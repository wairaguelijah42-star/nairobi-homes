import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { phoneNumber, amount, accountReference } = await req.json();

        const consumerKey = process.env.MPESA_CONSUMER_KEY;
        const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
        const passkey = process.env.MPESA_PASSKEY;
        const shortcode = process.env.MPESA_SHORTCODE || "174379"; // Default Test Shortcode
        const callbackUrl = process.env.MPESA_CALLBACK_URL || "https://mydomain.com/api/mpesa/callback";

        if (!consumerKey || !consumerSecret || !passkey) {
            return NextResponse.json(
                { error: "Missing M-Pesa Configuration (Env Variables)" },
                { status: 500 }
            );
        }

        // 1. Get Access Token
        const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
        const tokenResponse = await fetch(
            "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
            {
                headers: {
                    Authorization: `Basic ${auth}`,
                },
            }
        );

        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;

        if (!accessToken) {
            throw new Error("Failed to get Access Token");
        }

        // 2. Generate Password & Timestamp
        const date = new Date();
        const timestamp =
            date.getFullYear() +
            ("0" + (date.getMonth() + 1)).slice(-2) +
            ("0" + date.getDate()).slice(-2) +
            ("0" + date.getHours()).slice(-2) +
            ("0" + date.getMinutes()).slice(-2) +
            ("0" + date.getSeconds()).slice(-2);

        const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");

        // 3. Initiate STK Push
        const stkResponse = await fetch(
            "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    BusinessShortCode: shortcode,
                    Password: password,
                    Timestamp: timestamp,
                    TransactionType: "CustomerPayBillOnline",
                    Amount: amount,
                    PartyA: phoneNumber, // Phone number sending money
                    PartyB: shortcode, // Shortcode receiving money
                    PhoneNumber: phoneNumber,
                    CallBackURL: callbackUrl,
                    AccountReference: accountReference,
                    TransactionDesc: "Rent Payment",
                }),
            }
        );

        const stkData = await stkResponse.json();

        return NextResponse.json(stkData);
    } catch (error: any) {
        console.error("M-Pesa Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

import { auth, currentUser } from "@clerk/nextjs/server";

export async function POST(req: Request) {
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        // Sync tenant to local DB
        const email = user.emailAddresses[0]?.emailAddress;
        const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || email?.split('@')[0] || 'User';

        await prisma.user.upsert({
            where: { id: user.id },
            update: {},
            create: {
                id: user.id,
                email: email || "",
                name: name,
                role: "tenant", // Default to tenant for bookings
                password: "",
            }
        });

        const booking = await prisma.booking.create({
            data: {
                dateRequested: new Date(),
                bookingDate: new Date(body.bookingDate),
                status: "pending",
                tenantId: user.id, // Use authenticated user
                landlordId: body.landlordId,
                propertyId: body.houseId,
                notes: body.notes,
                paymentStatus: "pending"
            }
        });
        return NextResponse.json(booking);
    } catch (error) {
        console.error("Error creating booking:", error);
        return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const role = searchParams.get("role");

    if (!userId) return NextResponse.json({ error: "UserId required" }, { status: 400 });

    try {
        const where = role === "tenant" ? { tenantId: userId } : { landlordId: userId };
        const bookings = await prisma.booking.findMany({
            where,
            include: {
                property: true,
                tenant: true,
                landlord: true
            }
        });
        return NextResponse.json(bookings);
    } catch (error) {
        console.error("Error fetching bookings:", error);
        return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
    }
}

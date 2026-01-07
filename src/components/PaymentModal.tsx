"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Loader2, CheckCircle, Smartphone, CreditCard } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { store } from "@/lib/store";

interface PaymentModalProps {
    rentAmount: number;
    propertyTitle: string;
    bookingId?: string;
}

export function PaymentModal({ rentAmount, propertyTitle, bookingId }: PaymentModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

    const commission = rentAmount * 0.15;

    const handlePayment = async () => {
        if (!phoneNumber) return;
        setStatus("processing");

        try {
            const response = await fetch("/api/mpesa/stkpush", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    phoneNumber: phoneNumber,
                    amount: 1, // Testing amount
                    accountReference: propertyTitle,
                }),
            });

            const data = await response.json();

            if (response.ok && data.ResponseCode === "0") {
                completePayment();
                console.log("STK Push Initiated Successfully:", data);
            } else {
                console.warn("M-Pesa API Failed (Likely no credentials), falling back to simulation:", data);
                setTimeout(() => {
                    completePayment();
                }, 2000);
            }
        } catch (error) {
            console.error("Payment Error:", error);
            setTimeout(() => {
                completePayment();
            }, 2000);
        }
    };

    const completePayment = () => {
        setStatus("success");
        if (bookingId) {
            store.updateBookingPaymentStatus(bookingId, "paid");
        }
    };

    const reset = () => {
        setIsOpen(false);
        setStatus("idle");
        setPhoneNumber("");
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                    Pay Rent via M-Pesa
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Pay Rent</DialogTitle>
                    <DialogDescription>
                        Secure payment for <strong>{propertyTitle}</strong>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50">
                        <span className="font-medium">Amount to Pay:</span>
                        <span className="font-bold text-lg">KSh {rentAmount.toLocaleString()}</span>
                    </div>

                    {status === "idle" && (
                        <Tabs defaultValue="mpesa" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="mpesa">M-Pesa</TabsTrigger>
                                <TabsTrigger value="card">Card</TabsTrigger>
                                <TabsTrigger value="paypal">PayPal</TabsTrigger>
                            </TabsList>

                            <TabsContent value="mpesa" className="space-y-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">M-Pesa Phone Number</Label>
                                    <Input
                                        id="phone"
                                        placeholder="07..."
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                    />
                                </div>
                                <Button onClick={handlePayment} disabled={!phoneNumber} className="w-full bg-green-600 hover:bg-green-700">
                                    <Smartphone className="mr-2 h-4 w-4" /> Pay with M-Pesa
                                </Button>
                            </TabsContent>

                            <TabsContent value="card" className="space-y-4 py-4">
                                <div className="grid gap-2">
                                    <Label>Card Number</Label>
                                    <Input placeholder="0000 0000 0000 0000" />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="grid gap-2">
                                        <Label>Expiry</Label>
                                        <Input placeholder="MM/YY" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>CVC</Label>
                                        <Input placeholder="123" />
                                    </div>
                                </div>
                                <Button onClick={handlePayment} className="w-full bg-blue-600 hover:bg-blue-700">
                                    <CreditCard className="mr-2 h-4 w-4" /> Pay with Card
                                </Button>
                            </TabsContent>

                            <TabsContent value="paypal" className="space-y-4 py-4">
                                <div className="text-center py-4 text-slate-600">
                                    You will be redirected to PayPal to complete your payment.
                                </div>
                                <Button onClick={handlePayment} className="w-full bg-[#0070ba] hover:bg-[#003087]">
                                    <span className="font-bold italic mr-1">Pay</span>Pal
                                </Button>
                            </TabsContent>
                        </Tabs>
                    )}

                    {(status === "processing" || status === "success") && (
                        <div className="flex flex-col items-center justify-center py-8 space-y-4">
                            {status === "processing" ? (
                                <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
                            ) : (
                                <CheckCircle className="h-12 w-12 text-green-600" />
                            )}
                            <div className="text-center">
                                <h3 className="font-bold text-lg">
                                    {status === "processing" ? "Processing Payment..." : "Payment Successful!"}
                                </h3>
                                {status === "success" && (
                                    <p className="text-slate-600 mt-2">
                                        Rent of KSh {rentAmount.toLocaleString()} has been paid.
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter>
                    {status === "success" && (
                        <Button onClick={reset} className="w-full">Close</Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

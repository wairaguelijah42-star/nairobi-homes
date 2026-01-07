"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { store, BookingRequest } from "@/lib/store";
import { useEffect, useState } from "react";
import { PaymentModal } from "@/components/PaymentModal";

export default function TenantBookingsPage() {
    const [bookings, setBookings] = useState<BookingRequest[]>([]);

    useEffect(() => {
        const loadBookings = async () => {
            // In a real app, filter by logged-in tenant ID
            // For prototype, we'll assume the mock user "tenant1"
            const currentUser = store.getUsers().find(u => u.role === "tenant");
            if (currentUser) {
                const results = await store.getBookings(currentUser.id, "tenant");
                setBookings(results);
            }
        };
        loadBookings();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="container mx-auto py-10 px-4 flex-1">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">My Bookings & Viewings</h1>

                <div className="space-y-4">
                    {bookings.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-slate-500 mb-4">You haven't made any booking requests yet.</p>
                        </div>
                    ) : (
                        bookings.map((booking) => (
                            <Card key={booking.id}>
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-bold text-lg">{booking.houseTitle}</h3>
                                            <div className="flex items-center text-slate-500 text-sm mt-1">
                                                <Calendar className="h-4 w-4 mr-1" />
                                                Requested for: {new Date(booking.bookingDate).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <Badge variant={booking.status === "pending" ? "secondary" : booking.status === "approved" ? "default" : "destructive"}>
                                            {booking.status.toUpperCase()}
                                        </Badge>
                                    </div>

                                    <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-600">
                                        <p className="font-semibold mb-1">Status Update:</p>
                                        {booking.status === "pending" && "Waiting for landlord approval. You will be notified once confirmed."}
                                        {booking.status === "approved" && (
                                            <div className="space-y-4">
                                                <p>Great news! Your viewing has been confirmed. The landlord will contact you shortly.</p>
                                                {booking.paymentStatus === "paid" ? (
                                                    <div className="flex items-center text-green-600 font-bold">
                                                        <CheckCircle className="h-5 w-5 mr-2" />
                                                        Rent Paid
                                                    </div>
                                                ) : (
                                                    <div className="mt-4">
                                                        <p className="mb-2 text-slate-700">Ready to move in? Pay rent securely to finalize.</p>
                                                        <PaymentModal
                                                            rentAmount={45000} // Mock amount, ideally from property
                                                            propertyTitle={booking.houseTitle}
                                                            bookingId={booking.id}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        {booking.status === "rejected" && "Unfortunately, this request was declined. Please try another time or property."}
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}

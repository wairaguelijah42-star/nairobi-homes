"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Clock } from "lucide-react";
import Link from "next/link";
import { store, BookingRequest } from "@/lib/store";
import { useEffect, useState } from "react";

export default function LandlordRequestsPage() {
    const [requests, setRequests] = useState<BookingRequest[]>([]);

    useEffect(() => {
        const loadRequests = async () => {
            // In a real app, filter by landlord ID
            const res = await store.getBookings("landlord1", "landlord");
            setRequests(res);
        };
        loadRequests();
    }, []);

    const handleAction = async (id: string, status: "approved" | "rejected") => {
        await store.updateBookingStatus(id, status);
        // Refresh
        const res = await store.getBookings("landlord1", "landlord");
        setRequests(res);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Landlord Portal</h1>
                    <nav className="flex gap-4">
                        <Link href="/landlord/dashboard" className="hover:text-blue-400">Dashboard</Link>
                        <Link href="/landlord/listings" className="hover:text-blue-400">Listings</Link>
                        <Link href="/landlord/requests" className="text-blue-400 font-semibold">Requests</Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4 flex-1">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Booking Requests</h2>

                <div className="space-y-4">
                    {requests.length === 0 ? (
                        <p className="text-slate-500">No booking requests found.</p>
                    ) : (
                        requests.map((request) => (
                            <Card key={request.id}>
                                <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-lg">{request.tenantName}</h3>
                                            <Badge variant={request.status === "pending" ? "secondary" : request.status === "approved" ? "default" : "destructive"}>
                                                {request.status.toUpperCase()}
                                            </Badge>
                                        </div>
                                        <p className="text-slate-600">Requested: {request.houseTitle}</p>
                                        <p className="text-sm text-slate-500 flex items-center mt-1">
                                            <Clock className="h-3 w-3 mr-1" />
                                            Viewing Date: {new Date(request.bookingDate).toLocaleDateString()}
                                        </p>
                                        {request.notes && (
                                            <p className="text-sm text-slate-500 mt-2 bg-slate-100 p-2 rounded">
                                                "{request.notes}"
                                            </p>
                                        )}
                                    </div>

                                    {request.status === "pending" && (
                                        <div className="flex gap-2 w-full md:w-auto">
                                            <Button
                                                className="bg-green-600 hover:bg-green-700 flex-1 md:flex-none"
                                                onClick={() => handleAction(request.id, "approved")}
                                            >
                                                <Check className="mr-2 h-4 w-4" /> Approve
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                className="flex-1 md:flex-none"
                                                onClick={() => handleAction(request.id, "rejected")}
                                            >
                                                <X className="mr-2 h-4 w-4" /> Reject
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}

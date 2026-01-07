"use client";

import { Navbar } from "@/components/navbar";
import { CalendarView } from "@/components/CalendarView";
import { store } from "@/lib/store";
import { useEffect, useState } from "react";
import { BookingRequest } from "@/lib/store";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

import { useUser } from "@clerk/nextjs";

export default function LandlordCalendarPage() {
    const { user, isLoaded } = useUser();
    const [bookings, setBookings] = useState<BookingRequest[]>([]);

    useEffect(() => {
        const loadBookings = async () => {
            if (user?.id) {
                const res = await store.getBookings(user.id, "landlord");
                setBookings(res);
            }
        };
        if (isLoaded && user) {
            loadBookings();
        }
    }, [user, isLoaded]);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link href="/landlord/dashboard">
                            <Button variant="ghost" size="icon" className="text-white hover:text-blue-400">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        <h1 className="text-xl font-bold">Booking Calendar</h1>
                    </div>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4">
                <CalendarView bookings={bookings} />
            </main>
        </div>
    );
}

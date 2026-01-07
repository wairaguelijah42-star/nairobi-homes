"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingRequest } from "@/lib/store";

interface CalendarViewProps {
    bookings: BookingRequest[];
    onDateSelect?: (date: Date) => void;
}

export function CalendarView({ bookings, onDateSelect }: CalendarViewProps) {
    const [date, setDate] = useState<Date | undefined>(new Date());

    // Helper to check if a date has bookings
    const getBookingsForDate = (day: Date) => {
        return bookings.filter(b => {
            const bookingDate = new Date(b.bookingDate);
            return bookingDate.toDateString() === day.toDateString();
        });
    };

    const bookingsForSelectedDate = date ? getBookingsForDate(date) : [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Schedule</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(d) => {
                            setDate(d);
                            if (d && onDateSelect) onDateSelect(d);
                        }}
                        className="rounded-md border p-6 shadow-sm"
                        modifiers={{
                            booked: (d) => getBookingsForDate(d).length > 0,
                        }}
                        modifiersStyles={{
                            booked: {
                                fontWeight: "bold",
                                border: "2px solid #3b82f6", // Blue border
                                borderRadius: "100%",
                                color: "#1e40af"
                            }
                        }}
                    />
                </CardContent>
            </Card>

            <Card className="h-full">
                <CardHeader>
                    <CardTitle>
                        {date ? date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : "Select a date"}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {bookingsForSelectedDate.length > 0 ? (
                        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                            {bookingsForSelectedDate.map((booking) => (
                                <div key={booking.id} className="p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-bold text-base text-slate-900">{booking.houseTitle}</h3>
                                            <p className="text-sm text-slate-600">Tenant: <span className="font-medium">{booking.tenantName}</span></p>
                                        </div>
                                        <Badge variant={booking.status === "approved" ? "default" : booking.status === "rejected" ? "destructive" : "secondary"}>
                                            {booking.status}
                                        </Badge>
                                    </div>
                                    {booking.notes && (
                                        <div className="text-xs text-slate-600 bg-white p-2 rounded border mt-2">
                                            <span className="font-semibold">Note:</span> {booking.notes}
                                        </div>
                                    )}
                                    <div className="mt-3 pt-2 border-t flex justify-between text-xs text-slate-400">
                                        <span>Requested: {new Date(booking.dateRequested).toLocaleDateString()}</span>
                                        {booking.paymentStatus && (
                                            <span className={`font-medium ${booking.paymentStatus === 'paid' ? 'text-green-600' : 'text-orange-500'}`}>
                                                Payment: {booking.paymentStatus}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-slate-400 border-2 border-dashed rounded-lg bg-slate-50/50">
                            <p>No bookings for this date.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

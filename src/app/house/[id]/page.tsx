"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Bed, Bath, Check, Calendar, User } from "lucide-react";
import { store } from "@/lib/store";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";


export default function HouseDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;
    const [property, setProperty] = useState<any>(null);
    const [bookingDate, setBookingDate] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (id) {
            const found = store.getProperty(id);
            setProperty(found);
        }
    }, [id]);

    const handleBookViewing = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, we'd check auth status here
        // For prototype, we'll simulate a successful request

        const currentUser = store.getUsers().find(u => u.role === "tenant"); // Mock: grab first tenant

        if (!currentUser) {
            alert("Please login to book a viewing");
            router.push("/login");
            return;
        }

        store.addBooking({
            id: Math.random().toString(36).substr(2, 9),
            houseId: property.id,
            tenantId: currentUser.id,
            landlordId: "landlord1", // Mock landlord
            dateRequested: new Date().toISOString(),
            bookingDate: bookingDate,
            moveInDate: "", // Not set for viewing
            status: "pending" as const,
            notes: message,
            tenantName: currentUser.name,
            houseTitle: property.title
        });

        alert("Viewing request sent successfully!");
        router.push("/tenant/bookings");
    };

    if (!property) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="container mx-auto py-20 text-center">
                    <h1 className="text-2xl font-bold">Property not found</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            {/* Hero Image */}
            <div className="h-[500px] w-full relative">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <div className="container mx-auto">
                        <Badge className="mb-4 bg-primary text-white hover:bg-primary">{property.type}</Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{property.title}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-lg">
                            <span className="flex items-center"><MapPin className="h-5 w-5 mr-2" /> {property.location}</span>
                            <span className="flex items-center"><Bed className="h-5 w-5 mr-2" /> {property.bedrooms} Beds</span>
                            <span className="flex items-center"><Bath className="h-5 w-5 mr-2" /> {property.bathrooms} Baths</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto py-10 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Description</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 leading-relaxed text-lg">{property.description}</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Features & Amenities</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {property.amenities.map((amenity: string) => (
                                        <div key={amenity} className="flex items-center gap-2 text-slate-700">
                                            <Check className="h-5 w-5 text-green-500" />
                                            {amenity}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {property.rooms && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Room Details</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {property.rooms.map((room: any, idx: number) => (
                                            <div key={idx} className="border-b last:border-0 pb-4 last:pb-0">
                                                <h4 className="font-semibold text-lg">{room.name}</h4>
                                                <p className="text-slate-600">{room.description}</p>
                                                <span className="text-sm text-slate-400">{room.size}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Booking Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24 shadow-xl border-primary/10">
                            <CardHeader className="bg-slate-900 text-white rounded-t-lg">
                                <CardTitle className="flex justify-between items-center">
                                    <span>KES {property.price.toLocaleString()} <span className="text-sm font-normal text-slate-300">/ month</span></span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center">
                                        <User className="h-6 w-6 text-slate-500" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">Managed by Landlord</p>
                                        <p className="text-xs text-slate-500">Verified Partner</p>
                                    </div>
                                </div>

                                <form onSubmit={handleBookViewing} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Preferred Viewing Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                            <Input
                                                type="date"
                                                className="pl-10"
                                                required
                                                value={bookingDate}
                                                onChange={(e) => setBookingDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Message (Optional)</label>
                                        <Textarea
                                            placeholder="I'm interested in this property..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                        />
                                    </div>
                                    <Button type="submit" className="w-full size-lg text-lg">Request Viewing</Button>
                                </form>
                                <p className="text-center text-xs text-slate-500">
                                    By clicking "Request Viewing", you agree to our terms of service.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

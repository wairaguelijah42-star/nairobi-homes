"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, Bed, Bath, Check, Calendar, Star, User } from "lucide-react";
import { store } from "@/lib/store";
import { Property } from "@/lib/data";
import { notFound } from "next/navigation";
import { useState, use, useEffect } from "react";
import dynamic from "next/dynamic";
import { Chat } from "@/components/Chat";
import { PaymentModal } from "@/components/PaymentModal";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [property, setProperty] = useState<Property | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProp = async () => {
            const props = await store.getProperties();
            const found = props.find((p) => p.id === id);
            setProperty(found || null);
            setLoading(false);
        };
        fetchProp();
    }, [id]);

    const [bookingDate, setBookingDate] = useState("");
    const [isBooked, setIsBooked] = useState(false);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    if (!property) {
        return notFound();
    }

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();

        // Create booking request
        const newBooking = {
            id: Math.random().toString(36).substr(2, 9),
            houseId: property.id,
            tenantId: "tenant1", // Mock tenant
            landlordId: "landlord1", // Mock landlord
            dateRequested: new Date().toISOString(),
            bookingDate: bookingDate,
            moveInDate: "", // Not set in this flow yet
            status: "pending" as const,
            notes: "Requested via property page",
            tenantName: "John Doe", // Mock name
            houseTitle: property.title
        };

        store.addBooking(newBooking);
        setIsBooked(true);
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <div className="container py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image & Header */}

                        <div className="space-y-4">
                            <div className="grid grid-cols-4 gap-2 h-[400px]">
                                <div className="col-span-4 md:col-span-3 relative rounded-xl overflow-hidden shadow-lg h-full">
                                    <img
                                        src={property.image}
                                        alt={property.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <Badge className="absolute top-4 right-4 text-lg py-1 px-3 bg-white/90 text-slate-900 hover:bg-white">
                                        {property.type}
                                    </Badge>
                                    {property.furnishing === "Furnished" && (
                                        <Badge variant="secondary" className="absolute top-4 left-4 text-sm py-1 px-3 bg-emerald-100 text-emerald-800 shadow-sm border border-emerald-200">
                                            Furnished
                                        </Badge>
                                    )}
                                </div>
                                <div className="hidden md:flex flex-col gap-2 h-full">
                                    {property.interiorImages && property.interiorImages.length > 0 ? (
                                        property.interiorImages.slice(0, 2).map((img, idx) => (
                                            <div key={idx} className="relative flex-1 rounded-xl overflow-hidden shadow-md">
                                                <img src={img} alt="Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                            </div>
                                        ))
                                    ) : (
                                        <>
                                            <div className="relative flex-1 rounded-xl overflow-hidden shadow-md bg-slate-100 flex items-center justify-center text-slate-400">
                                                <span>No Image</span>
                                            </div>
                                            <div className="relative flex-1 rounded-xl overflow-hidden shadow-md bg-slate-100 flex items-center justify-center text-slate-400">
                                                <span>No Image</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Mobile Gallery Scroll if needed */}
                            {property.interiorImages && property.interiorImages.length > 0 && (
                                <div className="md:hidden flex gap-2 overflow-x-auto pb-2">
                                    {property.interiorImages.map((img, idx) => (
                                        <img key={idx} src={img} className="h-24 w-auto rounded-lg shadow-sm" alt="Interior" />
                                    ))}
                                </div>
                            )}

                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-bold text-slate-900">{property.title}</h1>
                                    <p className="text-lg text-slate-500 flex items-center mt-2">
                                        <MapPin className="h-5 w-5 mr-2" /> {property.location}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-bold text-primary">KSh {property.price.toLocaleString()}</p>
                                    <p className="text-slate-500">per month</p>
                                </div>
                            </div>

                            <div className="flex gap-6 text-slate-600 border-y py-4">
                                <div className="flex items-center">
                                    <Bed className="h-5 w-5 mr-2" />
                                    <span className="font-medium">
                                        {property.type === "Studio" || property.type === "Bedsitter" ? property.type : `${property.bedrooms} Bedrooms`}
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <Bath className="h-5 w-5 mr-2" />
                                    <span className="font-medium">{property.bathrooms} Bathrooms</span>
                                </div>
                                <div className="flex items-center">
                                    <Star className="h-5 w-5 mr-2 text-yellow-500" />
                                    <span className="font-medium">{property.rating} ({property.reviews} reviews)</span>
                                </div>
                            </div>
                        </div>


                        {/* Description */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-4">About this home</h2>
                            <p className="text-slate-600 leading-relaxed">
                                {property.description}
                            </p>
                        </div>

                        {/* Map */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border h-[400px] z-0">
                            <h2 className="text-xl font-bold mb-4">Location</h2>
                            <Map coordinates={property.coordinates} popupText={property.title} />
                        </div>

                        {/* Rooms Breakdown */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-4">Room Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {property.rooms.map((room) => (
                                    <div key={room.name} className="p-4 bg-slate-50 rounded-lg border">
                                        <h3 className="font-semibold text-slate-900">{room.name}</h3>
                                        <p className="text-sm text-slate-500 mt-1">{room.description}</p>
                                        <Badge variant="outline" className="mt-2 bg-white">
                                            {room.size}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-4">Amenities</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {property.amenities.map((amenity) => (
                                    <div key={amenity} className="flex items-center text-slate-600">
                                        <Check className="h-4 w-4 mr-2 text-green-500" />
                                        {amenity}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Booking */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24 shadow-lg border-primary/10">
                            <CardHeader className="bg-primary/5 border-b border-primary/10">
                                <CardTitle className="text-xl text-primary">Schedule a Viewing</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="date">Select Date</Label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="date"
                                            type="date"
                                            className="pl-10"
                                            min={new Date().toISOString().split('T')[0]}
                                            value={bookingDate}
                                            onChange={(e) => setBookingDate(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button className="w-full" size="lg" disabled={!bookingDate || isBooked}>
                                            {isBooked ? "Request Sent!" : "Book Viewing"}
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Confirm Booking</DialogTitle>
                                            <DialogDescription>
                                                You are requesting a viewing for <strong>{property.title}</strong> on <strong>{bookingDate}</strong>.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4 py-4">
                                            <div className="space-y-2">
                                                <Label>Full Name</Label>
                                                <Input placeholder="John Doe" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Phone Number</Label>
                                                <Input placeholder="+254 7..." />
                                            </div>
                                        </div>
                                        <DialogFooter>
                                            <Button onClick={handleBooking}>Confirm Request</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>

                                <div className="text-xs text-slate-500 text-center mt-4">
                                    <p>No payment required for booking.</p>
                                    <p>Agent will contact you to confirm.</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Payment Card */}
                        <Card className="mt-6 shadow-lg border-green-600/10">
                            <CardHeader className="bg-green-600/5 border-b border-green-600/10">
                                <CardTitle className="text-xl text-green-700">Ready to Move In?</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-slate-600">Monthly Rent</span>
                                    <span className="font-bold text-lg">KSh {property.price.toLocaleString()}</span>
                                </div>
                                <PaymentModal rentAmount={property.price} propertyTitle={property.title} />
                                <p className="text-xs text-slate-500 text-center mt-2">
                                    Secure payment via M-Pesa.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Agent Info */}
                        <Card className="mt-6">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center">
                                        <User className="h-6 w-6 text-slate-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Nairobi Homes Agent</p>
                                        <p className="text-sm text-slate-500">Licensed Realtor</p>
                                    </div>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" className="w-full">
                                            Contact Landlord
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle>Chat with Landlord</DialogTitle>
                                            <DialogDescription>
                                                Ask questions about this property.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <Chat />
                                    </DialogContent>
                                </Dialog>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

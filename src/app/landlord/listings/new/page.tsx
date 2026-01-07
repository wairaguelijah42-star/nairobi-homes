"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { store } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function NewListingPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        location: "",
        type: "1 Bedroom",
        bedrooms: "1",
        bathrooms: "1",
        description: "",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2560",
        // New Fields
        furnishing: "Unfurnished",
        interiorImages: ["", "", ""], // placeholders for 3 images
        isAirbnb: false,
        airbnbPrice: "",
        airbnbHostName: "Landlord (Me)",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        await store.addProperty({
            id: Math.random().toString(36).substr(2, 9),
            title: formData.title,
            price: Number(formData.price),
            location: formData.location,
            type: formData.type as any,
            bedrooms: Number(formData.bedrooms),
            bathrooms: Number(formData.bathrooms),
            image: formData.image,
            description: formData.description,
            amenities: ["WiFi", "Security"], // Default amenities
            isAvailable: true,
            rating: 0,
            reviews: 0,
            coordinates: { lat: -1.2921, lng: 36.7825 },
            rooms: [],
            // Mapped New Fields
            furnishing: formData.furnishing as any,
            interiorImages: formData.interiorImages.filter(img => img.length > 0),
            airbnbDetails: formData.isAirbnb ? {
                isAirbnb: true,
                pricePerNight: Number(formData.airbnbPrice),
                host: {
                    name: formData.airbnbHostName,
                    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200", // Default avatar
                    rating: 5.0,
                    joinedDate: new Date().toISOString()
                },
                availabilityDates: []
            } : undefined
        });

        setLoading(false);
        router.push("/landlord/listings");
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Landlord Portal</h1>
                    <nav className="flex gap-4">
                        <Link href="/landlord/dashboard" className="hover:text-blue-400">Dashboard</Link>
                        <Link href="/landlord/listings" className="text-blue-400 font-semibold">Listings</Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4 flex-1">
                <Card className="max-w-2xl mx-auto">
                    <CardHeader>
                        <CardTitle>Add New Property</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Property Title</label>
                                <Input
                                    placeholder="e.g. Modern 2 Bedroom in Kilimani"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Monthly Rent (KES)</label>
                                    <Input
                                        type="number"
                                        placeholder="45000"
                                        required
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Location</label>
                                    <Input
                                        placeholder="e.g. Kilimani"
                                        required
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Monthly Rent (KES)</label>
                                    <Input
                                        type="number"
                                        placeholder="45000"
                                        required={!formData.isAirbnb}
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        disabled={formData.isAirbnb} // Disable monthly rent if purely Airbnb, or keep both? Assuming exclusive for now based on 'or'.
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Location</label>
                                    <Input
                                        placeholder="e.g. Kilimani"
                                        required
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Airbnb Toggle */}
                            <div className="flex items-center space-x-2 border p-4 rounded-md bg-slate-50">
                                <input
                                    type="checkbox"
                                    id="airbnb"
                                    checked={formData.isAirbnb}
                                    onChange={(e) => setFormData({ ...formData, isAirbnb: e.target.checked })}
                                    className="h-4 w-4 rounded border-gray-300"
                                />
                                <label htmlFor="airbnb" className="text-sm font-medium">List as Airbnb / Short-term Stays</label>
                            </div>

                            {formData.isAirbnb && (
                                <div className="space-y-4 border p-4 rounded-md">
                                    <h3 className="font-semibold text-sm">Airbnb Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Price Per Night (KES)</label>
                                            <Input
                                                type="number"
                                                placeholder="5000"
                                                required
                                                value={formData.airbnbPrice}
                                                onChange={(e) => setFormData({ ...formData, airbnbPrice: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Host Name Display</label>
                                            <Input
                                                placeholder="e.g. John"
                                                value={formData.airbnbHostName}
                                                onChange={(e) => setFormData({ ...formData, airbnbHostName: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Type</label>
                                    <Select onValueChange={(val) => setFormData({ ...formData, type: val })} defaultValue={formData.type}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Studio">Studio</SelectItem>
                                            <SelectItem value="Bedsitter">Bedsitter</SelectItem>
                                            <SelectItem value="1 Bedroom">1 Bedroom</SelectItem>
                                            <SelectItem value="2 Bedroom">2 Bedroom</SelectItem>
                                            <SelectItem value="3 Bedroom">3 Bedroom</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Bedrooms</label>
                                    <Input
                                        type="number"
                                        value={formData.bedrooms}
                                        onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Bathrooms</label>
                                    <Input
                                        type="number"
                                        value={formData.bathrooms}
                                        onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Description</label>
                                <Textarea
                                    placeholder="Describe the property..."
                                    rows={4}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>


                            {/* Furnishing Section */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Furnishing</label>
                                <Select onValueChange={(val) => setFormData({ ...formData, furnishing: val })} defaultValue={formData.furnishing}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select furnishing" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Unfurnished">Unfurnished</SelectItem>
                                        <SelectItem value="Furnished">Furnished</SelectItem>
                                        <SelectItem value="Optional">Optional</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Main Image URL</label>
                                <Input
                                    placeholder="https://..."
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Interior Images {formData.furnishing === "Furnished" ? "(Furnished Setup)" : ""}</label>
                                <div className="grid grid-cols-1 gap-2">
                                    {formData.interiorImages.map((img, index) => (
                                        <Input
                                            key={index}
                                            placeholder={`Interior Image ${index + 1} URL (Bedroom, Kitchen, etc.)`}
                                            value={img}
                                            onChange={(e) => {
                                                const newImages = [...formData.interiorImages];
                                                newImages[index] = e.target.value;
                                                setFormData({ ...formData, interiorImages: newImages });
                                            }}
                                        />
                                    ))}
                                </div>
                                <p className="text-xs text-slate-500">Add up to 3 interior photos.</p>
                            </div>

                            <Button className="w-full" disabled={loading}>
                                {loading ? "Creating Listing..." : "Create Listing"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div >
    );
}

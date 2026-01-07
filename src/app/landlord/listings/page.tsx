"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, MapPin } from "lucide-react";
import Link from "next/link";
import { store } from "@/lib/store";
import { useEffect, useState } from "react";
import { Property } from "@/lib/data";

export default function LandlordListingsPage() {
    const [properties, setProperties] = useState<Property[]>([]);

    useEffect(() => {
        const loadProperties = async () => {
            const res = await store.getProperties();
            setProperties(res);
        };
        loadProperties();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this listing?")) {
            await store.deleteProperty(id);
            const res = await store.getProperties(); // Refresh list
            setProperties(res);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Landlord Portal</h1>
                    <nav className="flex gap-4">
                        <Link href="/landlord/dashboard" className="hover:text-blue-400">Dashboard</Link>
                        <Link href="/landlord/listings" className="text-blue-400 font-semibold">Listings</Link>
                        <Link href="/landlord/requests" className="hover:text-blue-400">Requests</Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4 flex-1">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">My Listings</h2>
                    <Link href="/landlord/listings/new">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <Plus className="mr-2 h-4 w-4" /> Add New Property
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property) => (
                        <Card key={property.id} className="overflow-hidden">
                            <div className="relative h-48">
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover"
                                />
                                <Badge className={`absolute top-2 right-2 ${property.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}>
                                    {property.isAvailable ? 'Active' : 'Occupied'}
                                </Badge>
                                {property.airbnbDetails?.isAirbnb && (
                                    <Badge className="absolute top-2 left-2 bg-rose-500">
                                        Airbnb
                                    </Badge>
                                )}
                                {property.type === "Studio" && (
                                    <Badge className="absolute bottom-2 left-2 bg-indigo-500">
                                        Studio
                                    </Badge>
                                )}
                            </div>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg">{property.title}</CardTitle>
                                    {property.furnishing && (
                                        <Badge variant="outline" className="text-xs">
                                            {property.furnishing}
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex items-center text-slate-500 text-sm">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    {property.location}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm line-clamp-2 mb-2">{property.description}</p>
                                <p className="font-bold text-lg">KES {property.price.toLocaleString()}</p>
                            </CardContent>
                            <CardFooter className="flex justify-between gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                    <Edit className="h-4 w-4 mr-2" /> Edit
                                </Button>
                                <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(property.id)}>
                                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}

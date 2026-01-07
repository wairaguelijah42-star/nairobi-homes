"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, MapPin, Bed, Bath, Filter, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { store } from "@/lib/store";
import { useState, useEffect, Suspense } from "react";
import { Property } from "@/lib/data";

import { useSearchParams } from "next/navigation";

import { PropertyMap } from "@/components/PropertyMap";

function SearchContent() {
    const searchParams = useSearchParams();
    const initialSearch = searchParams.get("search") || "";
    const [properties, setProperties] = useState<Property[]>([]);
    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [viewMode, setViewMode] = useState<"list" | "map">("list");

    useEffect(() => {
        const fetchProperties = async () => {
            const props = await store.getProperties();
            setProperties(props);
        };
        fetchProperties();
    }, []);

    const filteredProperties = properties.filter(p =>
        p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            {/* Search Header */}
            <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
                <div className="container mx-auto py-4 px-4">
                    <div className="flex gap-4 max-w-4xl mx-auto">
                        <div className="relative flex-1">
                            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <Input
                                placeholder="Search by location, type, or name..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {/* Auto-suggestions */}
                            {searchTerm.length > 1 && (
                                <div className="absolute top-full left-0 right-0 bg-white border rounded-b-lg shadow-lg z-50 mt-1">
                                    {filteredProperties.slice(0, 5).map(p => (
                                        <div
                                            key={p.id}
                                            className="p-2 hover:bg-slate-50 cursor-pointer flex justify-between items-center"
                                            onClick={() => {
                                                setSearchTerm(p.title);
                                                // In real app, navigate or filter
                                            }}
                                        >
                                            <span className="text-sm font-medium">{p.title}</span>
                                            <span className="text-xs text-slate-500">{p.location}</span>
                                        </div>
                                    ))}
                                    {filteredProperties.length === 0 && (
                                        <div className="p-3 text-sm text-slate-500 text-center">No matches found</div>
                                    )}
                                </div>
                            )}
                        </div>
                        <Button variant="outline" onClick={() => alert("Search Alert Saved! We'll notify you of new listings.")}>
                            <Filter className="mr-2 h-4 w-4" /> Save Search
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto py-10 px-4">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">
                        {filteredProperties.length} Homes found
                        {searchTerm && ` for "${searchTerm}"`}
                    </h1>
                    <div className="flex gap-2">
                        <Button
                            variant={viewMode === "list" ? "default" : "outline"}
                            onClick={() => setViewMode("list")}
                            size="sm"
                        >
                            List View
                        </Button>
                        <Button
                            variant={viewMode === "map" ? "default" : "outline"}
                            onClick={() => setViewMode("map")}
                            size="sm"
                        >
                            Map View
                        </Button>
                    </div>
                </div>

                {viewMode === "list" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProperties.map((property) => (
                            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative h-48">
                                    <img
                                        src={property.image}
                                        alt={property.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <Badge className="absolute top-2 right-2 bg-slate-900 text-white hover:bg-slate-800">
                                        KES {property.price.toLocaleString()}
                                    </Badge>
                                    {property.isVerified && (
                                        <Badge className="absolute bottom-2 left-2 bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1">
                                            <ShieldCheck className="h-3 w-3" /> Verified
                                        </Badge>
                                    )}
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-lg">{property.title}</CardTitle>
                                    <div className="flex items-center text-slate-500 text-sm">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        {property.location}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex gap-4 text-sm text-slate-600 mb-4">
                                        <span className="flex items-center"><Bed className="h-4 w-4 mr-1" /> {property.bedrooms} Beds</span>
                                        <span className="flex items-center"><Bath className="h-4 w-4 mr-1" /> {property.bathrooms} Baths</span>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        {property.amenities.slice(0, 2).map((amenity) => (
                                            <Badge key={amenity} variant="secondary" className="text-xs">
                                                {amenity}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/listings/${property.id}`} className="w-full">
                                        <Button className="w-full">View Details</Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <PropertyMap properties={filteredProperties} />
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <SearchContent />
        </Suspense>
    );
}

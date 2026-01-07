"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Bed, Bath } from "lucide-react";
import Link from "next/link";
import { store } from "@/lib/store";
import { useState, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import HouseCard from "@/components/HouseCard";
import { Property } from "@/lib/data";

function ListingsContent() {
    const searchParams = useSearchParams();
    const initialSearch = searchParams.get("search") || "";

    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [furnishingFilter, setFurnishingFilter] = useState<string | null>(null);

    useEffect(() => {
        const fetchProperties = async () => {
            const res = await store.getProperties();
            setProperties(res);
            setLoading(false);
        };
        fetchProperties();
    }, []);

    const filteredProperties = properties.filter((property) => {
        // Exclude Airbnb properties from main listings
        if (property.airbnbDetails?.isAirbnb) return false;

        const matchesSearch = property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            property.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType ? property.type === selectedType : true;

        const matchesFurnishing = furnishingFilter
            ? property.furnishing === furnishingFilter
            : true;

        return matchesSearch && matchesType && matchesFurnishing;
    });

    const propertyTypes = ["Bedsitter", "Studio", "1 Bedroom", "2 Bedroom", "3 Bedroom"];
    const furnishingOptions = ["Furnished", "Unfurnished"];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            <div className="container py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Available Properties</h1>
                        <p className="text-slate-500 mt-2">Find your next home from our curated list.</p>
                    </div>

                    <div className="flex flex-col gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search location..."
                                className="pl-9 bg-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Filters Row */}
                        <div className="flex flex-col sm:flex-row gap-2">
                            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                                <Button
                                    variant={selectedType === null ? "default" : "outline"}
                                    onClick={() => setSelectedType(null)}
                                    className="whitespace-nowrap"
                                >
                                    All Types
                                </Button>
                                {propertyTypes.map((type) => (
                                    <Button
                                        key={type}
                                        variant={selectedType === type ? "default" : "outline"}
                                        onClick={() => setSelectedType(type === selectedType ? null : type)}
                                        className="whitespace-nowrap"
                                    >
                                        {type}
                                    </Button>
                                ))}
                            </div>

                            <div className="flex gap-2">
                                {furnishingOptions.map((option) => (
                                    <Button
                                        key={option}
                                        variant={furnishingFilter === option ? "default" : "outline"}
                                        onClick={() => setFurnishingFilter(furnishingFilter === option ? null : option)}
                                        className="whitespace-nowrap"
                                        size="sm"
                                    >
                                        {option}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {filteredProperties.length === 0 ? (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-medium text-slate-900">No properties found</h3>
                        <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                        <Button
                            variant="link"
                            onClick={() => { setSearchTerm(""); setSelectedType(null); setFurnishingFilter(null); }}
                            className="mt-4"
                        >
                            Clear all filters
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProperties.map((property) => (
                            <HouseCard
                                key={property.id}
                                id={property.id}
                                title={property.title}
                                image={property.image}
                                location={property.location}
                                price={property.price}
                                type={property.type}
                                bedrooms={property.bedrooms}
                                bathrooms={property.bathrooms}
                                isAvailable={property.isAvailable}
                                isVerified={property.isVerified}
                                furnishing={property.furnishing}
                                airbnbDetails={property.airbnbDetails}
                            />
                            // <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow group bg-white">
                            //     <div className="relative h-48 overflow-hidden">
                            //         <img
                            //             src={property.image}
                            //             alt={property.title}
                            //             className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            //         />
                            //         <Badge className="absolute top-3 right-3 bg-white/90 text-slate-900 hover:bg-white">
                            //             {property.type}
                            //         </Badge>
                            //         {!property.isAvailable && (
                            //             <Badge variant="destructive" className="absolute top-3 left-3">
                            //                 Booked
                            //             </Badge>
                            //         )}
                            //     </div>
                            //     <CardHeader>
                            //         <div className="flex justify-between items-start">
                            //             <div>
                            //                 <CardTitle className="text-lg">{property.title}</CardTitle>
                            //                 <p className="text-sm text-slate-500 flex items-center mt-1">
                            //                     <MapPin className="h-3 w-3 mr-1" /> {property.location}
                            //                 </p>
                            //             </div>
                            //             <p className="font-bold text-primary">KSh {property.price.toLocaleString()}</p>
                            //         </div>
                            //     </CardHeader>
                            //     <CardContent>
                            //         <div className="flex gap-4 text-sm text-slate-600">
                            //             <div className="flex items-center">
                            //                 <Bed className="h-4 w-4 mr-1" /> {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} Bed`}
                            //             </div>
                            //             <div className="flex items-center">
                            //                 <Bath className="h-4 w-4 mr-1" /> {property.bathrooms} Bath
                            //             </div>
                            //         </div>
                            //         <div className="mt-4 flex flex-wrap gap-2">
                            //             {property.amenities.slice(0, 3).map((amenity) => (
                            //                 <Badge key={amenity} variant="secondary" className="text-xs font-normal">
                            //                     {amenity}
                            //                 </Badge>
                            //             ))}
                            //             {property.amenities.length > 3 && (
                            //                 <Badge variant="secondary" className="text-xs font-normal">
                            //                     +{property.amenities.length - 3} more
                            //                 </Badge>
                            //             )}
                            //         </div>
                            //     </CardContent>
                            //     <CardFooter>
                            //         <Link href={`/listings/${property.id}`} className="w-full">
                            //             <Button className="w-full">View Details</Button>
                            //         </Link>
                            //     </CardFooter>
                            // </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ListingsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ListingsContent />
        </Suspense>
    );
}

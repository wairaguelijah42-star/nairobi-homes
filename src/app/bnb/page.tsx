import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Wifi, Tv, Coffee } from "lucide-react";
import Link from "next/link";
import { properties } from "@/lib/data";

export default function BNBPage() {
    const listings = properties.filter(p => p.airbnbDetails?.isAirbnb);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />
            <div className="container mx-auto py-10 px-4">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Short-Stay & Airbnb</h1>
                        <p className="text-slate-500">Discover perfect getaways in Nairobi</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((listing) => (
                        <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white group">
                            <div className="relative h-64">
                                <img
                                    src={listing.image}
                                    alt={listing.title}
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <Badge className="bg-white/90 text-slate-900 hover:bg-white backdrop-blur-sm">
                                        KES {listing.airbnbDetails?.pricePerNight.toLocaleString()}/night
                                    </Badge>
                                </div>
                                {listing.airbnbDetails?.host && (
                                    <div className="absolute bottom-2 left-2 flex items-center gap-2 bg-black/50 backdrop-blur-sm p-1 rounded-full pr-3">
                                        <img src={listing.airbnbDetails.host.photo} className="w-8 h-8 rounded-full border-2 border-white" alt={listing.airbnbDetails.host.name} />
                                        <span className="text-white text-xs font-medium">Hosted by {listing.airbnbDetails.host.name.split(' ')[0]}</span>
                                    </div>
                                )}
                            </div>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-xl line-clamp-1">{listing.title}</CardTitle>
                                    <div className="flex items-center text-slate-900 text-sm font-bold">
                                        <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                                        {listing.rating}
                                    </div>
                                </div>
                                <div className="flex items-center text-slate-500 text-sm mt-1">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    {listing.location}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex gap-2 flex-wrap mb-4">
                                    {listing.amenities.slice(0, 3).map((amenity) => (
                                        <Badge key={amenity} variant="secondary" className="text-xs font-normal">
                                            {amenity}
                                        </Badge>
                                    ))}
                                    {listing.amenities.length > 3 && (
                                        <Badge variant="secondary" className="text-xs font-normal">+{listing.amenities.length - 3}</Badge>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Link href={`/bnb/${listing.id}`} className="w-full">
                                    <Button className="w-full">View Details</Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

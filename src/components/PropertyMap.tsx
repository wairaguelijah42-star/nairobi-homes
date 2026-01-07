"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Property } from "@/lib/data";
import { Card } from "@/components/ui/card";

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });

interface PropertyMapProps {
    properties: Property[];
}

export function PropertyMap({ properties }: PropertyMapProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <div className="h-[400px] w-full bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-slate-400">Loading Map...</div>;
    }

    // Default center (Nairobi)
    const center = [-1.2921, 36.8219];

    return (
        <Card className="overflow-hidden h-[500px] w-full z-0">
            <MapContainer center={center as any} zoom={12} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {properties.map((property) => (
                    property.coordinates && (
                        <Marker key={property.id} position={[property.coordinates.lat, property.coordinates.lng]}>
                            <Popup>
                                <div className="text-sm">
                                    <h3 className="font-bold">{property.title}</h3>
                                    <p className="text-slate-600">{property.location}</p>
                                    <p className="font-semibold text-blue-600">KES {property.price.toLocaleString()}</p>
                                    <a href={`/listings/${property.id}`} className="text-xs text-blue-500 hover:underline mt-1 block">View Details</a>
                                </div>
                            </Popup>
                        </Marker>
                    )
                ))}
            </MapContainer>
        </Card>
    );
}

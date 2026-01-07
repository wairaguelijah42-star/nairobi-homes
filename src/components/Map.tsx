"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Navigation } from "lucide-react";

// Fix for default marker icon in Next.js/Leaflet
const iconRetinaUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png";
const iconUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png";
const shadowUrl = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png";

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

// Custom Icon for User Location (Blue Dot style)
const UserIcon = L.divIcon({
    className: "user-location-marker",
    html: `<div style="background-color: #3b82f6; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
    coordinates: {
        lat: number;
        lng: number;
    };
    popupText?: string;
}

function LocationMarker() {
    const [position, setPosition] = useState<L.LatLng | null>(null);
    const map = useMap();

    useEffect(() => {
        map.locate().on("locationfound", function (e) {
            setPosition(e.latlng);
            // Optional: Fly to user location on load? Maybe annoying if looking at property.
            // map.flyTo(e.latlng, map.getZoom());
        });
    }, [map]);

    return position === null ? null : (
        <Marker position={position} icon={UserIcon}>
            <Popup>You are here</Popup>
        </Marker>
    );
}

export default function Map({ coordinates, popupText }: MapProps) {
    const [map, setMap] = useState<L.Map | null>(null);

    const handleLocateMe = () => {
        if (map) {
            map.locate().on("locationfound", function (e) {
                map.flyTo(e.latlng, 15);
            });
        }
    };

    return (
        <div className="relative h-full w-full">
            <MapContainer
                center={[coordinates.lat, coordinates.lng]}
                zoom={15}
                scrollWheelZoom={false}
                className="h-full w-full rounded-lg z-0"
                ref={setMap}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[coordinates.lat, coordinates.lng]}>
                    <Popup>{popupText || "Location"}</Popup>
                </Marker>
                <LocationMarker />
            </MapContainer>
            <Button
                size="icon"
                className="absolute bottom-4 right-4 z-[1000] rounded-full shadow-lg"
                onClick={handleLocateMe}
                title="Show my location"
            >
                <Navigation className="h-5 w-5" />
            </Button>
        </div>
    );
}

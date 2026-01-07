import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const properties = await prisma.property.findMany({
            include: {
                rooms: true,
                inspections: true,
            }
        });
        return NextResponse.json(properties);
    } catch (error) {
        console.error("Error fetching properties:", error);
        return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 });
    }
}

import { auth, currentUser } from "@clerk/nextjs/server";

export async function POST(req: Request) {
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        // Sync user to local DB to ensure Foreign Key constraint is met
        const email = user.emailAddresses[0]?.emailAddress;
        const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || email?.split('@')[0] || 'User';
        
        await prisma.user.upsert({
            where: { id: user.id },
            update: {},
            create: {
                id: user.id,
                email: email || "",
                name: name,
                role: "landlord", // Default to landlord when creating a property
                password: "", // Optional now
            }
        });

        const property = await prisma.property.create({
            data: {
                title: body.title,
                price: Number(body.price),
                location: body.location,
                type: body.type,
                bedrooms: Number(body.bedrooms),
                bathrooms: Number(body.bathrooms),
                image: body.image,
                description: body.description,
                amenities: JSON.stringify(body.amenities || []),
                interiorImages: JSON.stringify(body.interiorImages || []),
                airbnbDetails: body.airbnbDetails ? JSON.stringify(body.airbnbDetails) : null,
                furnishing: body.furnishing || "Unfurnished",
                isAvailable: true,
                landlordId: user.id,
                lat: body.coordinates?.lat || -1.2921,
                lng: body.coordinates?.lng || 36.7825
            }
        });

        return NextResponse.json(property);
    } catch (error) {
        console.error("Error creating property:", error);
        return NextResponse.json({ error: "Failed to create property" }, { status: 500 });
    }
}

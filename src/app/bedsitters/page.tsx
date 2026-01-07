import { Navbar } from "@/components/navbar";
import { prisma } from "@/lib/db";
import HouseCard from "@/components/HouseCard";

export default async function BedsittersPage() {
    // Fetch only bedsitters
    const rawProperties = await prisma.property.findMany({
        where: {
            type: {
                contains: "Bedsitter"
            }
        }
    });

    const properties = rawProperties.map(p => ({
        ...p,
        amenities: JSON.parse(p.amenities || "[]"),
        airbnbDetails: p.airbnbDetails ? JSON.parse(p.airbnbDetails) : null,
        rooms: [],
        inspectionLogs: []
    }));

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />
            <div className="container mx-auto py-16 px-4">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Bedsitters in Nairobi</h1>
                <p className="text-slate-500 mb-8">Affordable and cozy living spaces.</p>

                {properties.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-slate-500">No bedsitters found at the moment. Check back soon!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {properties.map((property) => (
                            <HouseCard key={property.id} {...property} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const properties = [
    {
        title: "Modern 2 Bedroom in Kilimani",
        price: 45000,
        location: "Kilimani, Nairobi",
        type: "1 Bedroom",
        bedrooms: 1,
        bathrooms: 1,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2560&auto=format&fit=crop",
        description: "A stylish 1-bedroom apartment in the heart of Kilimani. Close to Yaya Centre and Adlife Plaza. Features a spacious living area and modern kitchen.",
        amenities: JSON.stringify(["WiFi", "Gym", "Swimming Pool", "Parking", "24/7 Security"]),
        isAvailable: true,
        rating: 4.8,
        reviewsCount: 12,
        lat: -1.2921,
        lng: 36.7825,
        isVerified: true,
        lastReviewedDate: new Date(),
        rooms: [
            { name: "Living Room", description: "Open plan living area with balcony access", size: "20 sqm" },
            { name: "Bedroom", description: "Master ensuite with fitted wardrobes", size: "15 sqm" },
            { name: "Kitchen", description: "Modern fitted kitchen with granite tops", size: "10 sqm" },
        ]
    },
    {
        title: "Luxury 2 Bedroom in Westlands",
        price: 85000,
        location: "Westlands, Nairobi",
        type: "2 Bedroom",
        bedrooms: 2,
        bathrooms: 2,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2560&auto=format&fit=crop",
        description: "Premium 2-bedroom apartment with panoramic views of the city. High-end finishes and access to rooftop lounge.",
        amenities: JSON.stringify(["Gym", "Rooftop Pool", "Backup Generator", "High Speed Lifts", "Sauna"]),
        isAvailable: false,
        rating: 4.9,
        reviewsCount: 25,
        lat: -1.2683,
        lng: 36.8111,
        isVerified: true,
        lastReviewedDate: new Date("2023-01-01"),
        rooms: [
            { name: "Living Room", description: "Large lounge with dining area", size: "35 sqm" },
            { name: "Master Bedroom", description: "Ensuite with walk-in closet", size: "20 sqm" },
            { name: "Guest Bedroom", description: "Spacious with adjacent bathroom", size: "16 sqm" },
            { name: "Kitchen", description: "Fully fitted with pantry", size: "12 sqm" },
        ]
    },
    {
        title: "Cozy Bedsitter in Roysambu",
        price: 12000,
        location: "Roysambu, Thika Road",
        type: "Bedsitter",
        bedrooms: 0,
        bathrooms: 1,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2560&auto=format&fit=crop",
        description: "Affordable and secure bedsitter near TRM. Ideal for students or young professionals. Tiled floors and instant shower.",
        amenities: JSON.stringify(["WiFi", "Water 24/7", "CCTV", "Near Bus Stop"]),
        isAvailable: true,
        rating: 4.2,
        reviewsCount: 8,
        lat: -1.2186,
        lng: 36.8868,
        isVerified: false,
        rooms: [
            { name: "Main Room", description: "Spacious room serving as living and bedroom", size: "18 sqm" },
            { name: "Bathroom", description: "Private bathroom with instant shower", size: "4 sqm" },
        ]
    }
]

async function main() {
    // Create Users
    const tenant = await prisma.user.upsert({
        where: { email: 'tenant@example.com' },
        update: {},
        create: {
            email: 'tenant@example.com',
            name: 'John Doe',
            role: 'tenant',
            password: 'password', // In real app, hash this
            idVerified: true,
            kycStatus: 'verified',
            walletBalance: 5000,
        },
    })

    const landlord = await prisma.user.upsert({
        where: { email: 'landlord@example.com' },
        update: {},
        create: {
            email: 'landlord@example.com',
            name: 'Jane Smith',
            role: 'landlord',
            password: 'password',
            idVerified: true,
            kycStatus: 'verified',
            walletBalance: 150000,
        },
    })

    console.log({ tenant, landlord })

    // Create Properties
    for (const p of properties) {
        const { rooms, ...propData } = p
        const property = await prisma.property.create({
            data: {
                ...propData,
                landlordId: landlord.id,
                rooms: {
                    create: rooms
                }
            },
        })
        console.log(`Created property with id: ${property.id}`)
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

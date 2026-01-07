export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: "Bedsitter" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Single Room" | "Studio";
  bedrooms: number;
  bathrooms: number;
  image: string;
  interiorImages?: string[];
  furnishing?: "Furnished" | "Unfurnished" | "Optional";
  description: string;
  amenities: string[];
  isAvailable: boolean;
  rating: number;
  reviews: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  rooms: {
    name: string;
    description: string;
    size: string;
  }[];
  lastReviewedDate?: string;
  isVerified?: boolean;
  inspectionLogs?: {
    date: string;
    notes: string;
    photos: string[];
  }[];
  airbnbDetails?: {
    isAirbnb: boolean;
    pricePerNight: number;
    host: {
      name: string;
      photo: string;
      rating: number;
      joinedDate: string;
    };
    availabilityDates: string[]; // ISO dates
  };
}

export const properties: Property[] = [
  // --- KILIMANI & PREMIUM AREAS ---
  {
    id: "1",
    title: "Modern 2 Bedroom in Kilimani",
    price: 45000,
    location: "Kilimani, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2560&auto=format&fit=crop",
    description: "A stylish 1-bedroom apartment in the heart of Kilimani. Close to Yaya Centre and Adlife Plaza. Features a spacious living area and modern kitchen.",
    amenities: ["WiFi", "Gym", "Swimming Pool", "Parking", "24/7 Security"],
    isAvailable: true,
    rating: 4.8,
    reviews: 12,
    coordinates: { lat: -1.2921, lng: 36.7825 },
    rooms: [
      { name: "Living Room", description: "Open plan living area with balcony access", size: "20 sqm" },
      { name: "Bedroom", description: "Master ensuite with fitted wardrobes", size: "15 sqm" },
      { name: "Kitchen", description: "Modern fitted kitchen with granite tops", size: "10 sqm" },
    ],
    lastReviewedDate: new Date().toISOString(),
    isVerified: true,
    inspectionLogs: [
      { date: "2023-11-15", notes: "Annual inspection passed.", photos: [] }
    ],
    interiorImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200"
    ],
    furnishing: "Unfurnished"
  },
  {
    id: "3",
    title: "Luxury 2 Bedroom in Westlands",
    price: 85000,
    location: "Westlands, Nairobi",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2560",
    interiorImages: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    furnishing: "Furnished",
    description: "Premium 2-bedroom apartment with panoramic views of the city. High-end finishes and access to rooftop lounge.",
    amenities: ["Gym", "Rooftop Pool", "Backup Generator", "High Speed Lifts", "Sauna"],
    isAvailable: false,
    rating: 4.9,
    reviews: 25,
    coordinates: { lat: -1.2683, lng: 36.8111 },
    rooms: [
      { name: "Living Room", description: "Large lounge with dining area", size: "35 sqm" },
      { name: "Master Bedroom", description: "Ensuite with walk-in closet", size: "20 sqm" },
      { name: "Guest Bedroom", description: "Spacious with adjacent bathroom", size: "16 sqm" },
      { name: "Kitchen", description: "Fully fitted with pantry", size: "12 sqm" },
    ],
    lastReviewedDate: "2023-01-01", // Old review date to test mandatory review
    isVerified: true,

  },
  {
    id: "6",
    title: "Executive 2 Bedroom in Lavington",
    price: 75000,
    location: "Lavington, Nairobi",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2560&auto=format&fit=crop",
    description: "Serene 2-bedroom apartment in a leafy suburb. Close to Lavington Mall and international schools.",
    amenities: ["Garden", "Kids Play Area", "Borehole", "Solar Water Heating"],
    isAvailable: true,
    furnishing: "Unfurnished",
    rating: 4.7,
    reviews: 18,
    interiorImages: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1200"
    ],
    coordinates: { lat: -1.2758, lng: 36.7658 },
    rooms: [
      { name: "Living Room", description: "Spacious with large windows", size: "30 sqm" },
      { name: "Bedrooms", description: "All ensuite", size: "18 sqm each" },
      { name: "Kitchen", description: "Closed kitchen with laundry area", size: "14 sqm" },
    ],
  },
  {
    id: "7",
    title: "Spacious 3 Bedroom in Kileleshwa",
    price: 95000,
    location: "Kileleshwa, Nairobi",
    type: "3 Bedroom",
    bedrooms: 3,
    bathrooms: 3,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2560",
    interiorImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    furnishing: "Furnished",
    description: "Family-friendly 3-bedroom apartment with DSQ. Quiet neighborhood with easy access to Kasuku Centre.",
    amenities: ["DSQ", "Swimming Pool", "Gym", "2 Parking Spots", "Intercom"],
    isAvailable: true,
    rating: 4.6,
    reviews: 10,
    coordinates: { lat: -1.2833, lng: 36.7833 },
    rooms: [
      { name: "Lounge", description: "Huge lounge with balcony", size: "40 sqm" },
      { name: "Kitchen", description: "American open plan kitchen", size: "15 sqm" },
    ],
  },

  // --- THIKA ROAD & STUDENT AREAS ---
  {
    id: "2",
    title: "Cozy Bedsitter in Roysambu",
    price: 12000,
    location: "Roysambu, Thika Road",
    type: "Bedsitter",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2560&auto=format&fit=crop",
    description: "Affordable and secure bedsitter near TRM. Ideal for students or young professionals. Tiled floors and instant shower.",
    amenities: ["WiFi", "Water 24/7", "CCTV", "Near Bus Stop"],
    isAvailable: true,
    furnishing: "Unfurnished",
    rating: 4.2,
    reviews: 8,
    interiorImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    coordinates: { lat: -1.2186, lng: 36.8868 },
    rooms: [
      { name: "Main Room", description: "Spacious room serving as living and bedroom", size: "18 sqm" },
      { name: "Bathroom", description: "Private bathroom with instant shower", size: "4 sqm" },
    ],
  },
  {
    id: "8",
    title: "Modern 1 Bedroom in Kasarani",
    price: 18000,
    location: "Kasarani, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2560&auto=format&fit=crop",
    description: "Newly built 1-bedroom apartment near Kasarani Stadium. Good finishes and reliable water supply.",
    amenities: ["Balcony", "CCTV", "Water Storage", "Pre-paid Meter"],
    isAvailable: true,
    rating: 4.1,
    reviews: 6,
    interiorImages: [
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    coordinates: { lat: -1.2244, lng: 36.8978 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Living Room", description: "Tiled living area", size: "16 sqm" },
      { name: "Bedroom", description: "Fits queen size bed", size: "12 sqm" },
    ],
  },
  {
    id: "9",
    title: "Cheap Bedsitter in Zimmerman",
    price: 9000,
    location: "Zimmerman, Nairobi",
    type: "Bedsitter",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2560&auto=format&fit=crop",
    description: "Budget-friendly bedsitter in a secure plot. Close to public transport and local market.",
    amenities: ["Secure Gate", "Water 24/7", "Tokens"],
    isAvailable: true,
    rating: 3.8,
    reviews: 4,
    interiorImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200"
    ],
    coordinates: { lat: -1.2133, lng: 36.8933 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Room", description: "Standard size room", size: "14 sqm" },
    ],
  },

  // --- WAIYAKI WAY & WESTLANDS NEIGHBORS ---
  {
    id: "5",
    title: "Affordable Bedsitter in Uthiru",
    price: 8000,
    location: "Uthiru, Waiyaki Way",
    type: "Bedsitter",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=2560&auto=format&fit=crop",
    description: "Neat bedsitter along Waiyaki Way. Quick commute to Westlands and CBD.",
    amenities: ["Water 24/7", "Caretaker", "Secure Gate"],
    isAvailable: true,
    rating: 4.0,
    reviews: 5,
    interiorImages: [
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=1200"
    ],
    coordinates: { lat: -1.2598, lng: 36.7458 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Main Room", description: "Tiled room with kitchenette", size: "15 sqm" },
    ],
  },
  {
    id: "10",
    title: "Spacious 1 Bedroom in Kangemi",
    price: 15000,
    location: "Kangemi, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=2560&auto=format&fit=crop",
    description: "Very spacious 1-bedroom unit near the flyover. Easy access to public transport.",
    amenities: ["Balcony", "Large Windows", "Water Tank"],
    isAvailable: true,
    rating: 3.9,
    reviews: 7,
    interiorImages: [
      "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=1200"
    ],
    coordinates: { lat: -1.2633, lng: 36.7500 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Living Room", description: "Large living area", size: "20 sqm" },
    ],
  },
  {
    id: "11",
    title: "2 Bedroom in Parklands",
    price: 55000,
    location: "Parklands, Nairobi",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2560&auto=format&fit=crop",
    description: "Older but well-maintained 2-bedroom apartment. Very secure and close to Aga Khan Hospital.",
    amenities: ["24/7 Security", "Parking", "Quiet Compound"],
    isAvailable: true,
    rating: 4.3,
    reviews: 9,
    interiorImages: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    coordinates: { lat: -1.2639, lng: 36.8231 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Lounge", description: "Parquet floors", size: "25 sqm" },
    ],
  },

  // --- NGARA & CBD SURROUNDINGS ---
  {
    id: "12",
    title: "Modern Bedsitter in Ngara",
    price: 15000,
    location: "Ngara, Nairobi",
    type: "Bedsitter",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=2560&auto=format&fit=crop",
    description: "High-quality bedsitter in Museum Hill area. Walking distance to CBD.",
    amenities: ["WiFi", "CCTV", "Rooftop Hanging Lines", "Biometric Access"],
    isAvailable: true,
    rating: 4.5,
    reviews: 14,
    interiorImages: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1200"
    ],
    coordinates: { lat: -1.2764, lng: 36.8172 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Room", description: "Modern fittings", size: "16 sqm" },
    ],
  },
  {
    id: "13",
    title: "1 Bedroom in Pangani",
    price: 22000,
    location: "Pangani, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2560&auto=format&fit=crop",
    description: "Accessible 1-bedroom apartment along Thika Road. Close to Guru Nanak Hospital.",
    amenities: ["Lift", "Borehole", "Security Guard"],
    isAvailable: true,
    rating: 4.1,
    reviews: 8,
    interiorImages: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200"
    ],
    coordinates: { lat: -1.2689, lng: 36.8344 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Living Room", description: "Standard size", size: "15 sqm" },
    ],
  },

  // --- MOMBASA ROAD & SOUTH B/C ---
  {
    id: "4",
    title: "Spacious 1 Bedroom in South B",
    price: 25000,
    location: "South B, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2560&auto=format&fit=crop",
    description: "Well-lit 1-bedroom apartment in a quiet compound. Easy access to Mombasa Road and CBD.",
    amenities: ["Parking", "Water Storage", "Secure Compound"],
    isAvailable: true,
    rating: 4.5,
    reviews: 15,
    interiorImages: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    coordinates: { lat: -1.3089, lng: 36.8355 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Living Room", description: "Comfortable living space", size: "18 sqm" },
      { name: "Bedroom", description: "Standard bedroom with wardrobes", size: "14 sqm" },
      { name: "Kitchen", description: "Kitchen with balcony utility area", size: "8 sqm" },
    ],
  },
  {
    id: "14",
    title: "3 Bedroom Maisonette in South C",
    price: 65000,
    location: "South C, Nairobi",
    type: "3 Bedroom",
    bedrooms: 3,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2560&auto=format&fit=crop",
    description: "Standalone maisonette with own compound. Ideal for a large family.",
    amenities: ["Own Compound", "Garden", "Pet Friendly", "Garage"],
    isAvailable: true,
    rating: 4.6,
    reviews: 11,
    interiorImages: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200",
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"
    ],
    coordinates: { lat: -1.3189, lng: 36.8255 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Living Room", description: "Sunken lounge", size: "30 sqm" },
    ],
  },
  {
    id: "15",
    title: "Single Room in Pipeline",
    price: 5000,
    location: "Pipeline, Nairobi",
    type: "Single Room",
    bedrooms: 0,
    bathrooms: 0, // Shared
    image: "https://images.unsplash.com/photo-1594488518026-d1671295966c?q=80&w=2560&auto=format&fit=crop",
    description: "Very affordable single room in Pipeline. Shared amenities. Close to industrial area.",
    amenities: ["Water Available", "Near Bus Stop"],
    isAvailable: true,
    rating: 3.5,
    reviews: 3,
    interiorImages: [
      "https://images.unsplash.com/photo-1594488518026-d1671295966c?q=80&w=1200"
    ],
    coordinates: { lat: -1.3100, lng: 36.8800 },
    furnishing: "Unfurnished",
    rooms: [
      { name: "Room", description: "Basic room", size: "10 sqm" },
    ],
  },
  // --- STUDIO APARTMENTS ---
  {
    id: "16",
    title: "Modern Studio in Westlands",
    price: 35000,
    location: "Westlands, Nairobi",
    type: "Studio",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=2560",
    interiorImages: [
      "https://images.unsplash.com/photo-1505693416388-b0346efee53e?q=80&w=1200", // Studio layout
      "https://images.unsplash.com/photo-1556912173-3db9963ee790?q=80&w=1200"  // Kitchenette
    ],
    description: "Chic studio apartment perfect for young professionals. High-end finishes.",
    amenities: ["Gym", "High Speed Lift", "Backup Generator", "WiFi"],
    isAvailable: true,
    rating: 4.7,
    reviews: 5,
    coordinates: { lat: -1.267, lng: 36.812 },
    rooms: [
      { name: "Main Space", description: "Combined living and sleeping area", size: "25 sqm" }
    ],
    furnishing: "Unfurnished"
  },
  // --- AIRBNB PROPERTIES ---
  {
    id: "ab-1",
    title: "Cozy Garden Cottage - Airbnb",
    price: 0, // Placeholder for monthly price
    location: "Karen, Nairobi",
    type: "1 Bedroom",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2560",
    interiorImages: [
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?q=80&w=1200", // Bedroom
      "https://images.unsplash.com/photo-1560448075-bb485b067938?q=80&w=1200"  // Living
    ],
    description: "A peaceful retreat in Karen. Perfect for short stays.",
    amenities: ["WiFi", "Garden", "Parking", "Kitchen", "Washer"],
    isAvailable: true,
    rating: 4.9,
    reviews: 42,
    coordinates: { lat: -1.320, lng: 36.700 },
    rooms: [
      { name: "Bedroom/Living", description: "Open plan cottage", size: "40 sqm" }
    ],
    furnishing: "Furnished",
    airbnbDetails: {
      isAirbnb: true,
      pricePerNight: 5500,
      host: {
        name: "Sarah W.",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
        rating: 4.95,
        joinedDate: "2020-03-15"
      },
      availabilityDates: ["2023-12-10", "2023-12-11", "2023-12-12"]
    }
  },
  {
    id: "ab-2",
    title: "Urban Heights View - Airbnb",
    price: 0,
    location: "Kilimani, Nairobi",
    type: "2 Bedroom",
    bedrooms: 2,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2560",
    interiorImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200"
    ],
    description: "Stunning views of the city. Modern amenities and close to nightlife.",
    amenities: ["Pool", "Gym", "Smart TV", "WiFi", "AC"],
    isAvailable: true,
    rating: 4.85,
    reviews: 28,
    coordinates: { lat: -1.292, lng: 36.785 },
    rooms: [
      { name: "Master Suite", description: "King bed with ensuite", size: "20 sqm" }
    ],
    furnishing: "Furnished",
    airbnbDetails: {
      isAirbnb: true,
      pricePerNight: 8500,
      host: {
        name: "David K.",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
        rating: 4.8,
        joinedDate: "2021-08-01"
      },
      availabilityDates: ["2023-12-15", "2023-12-16"]
    }
  }
];

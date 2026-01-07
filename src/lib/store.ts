import { Property } from "./data";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "tenant" | "landlord";
  password?: string;
  idVerified?: boolean;
  kycStatus?: "pending" | "verified" | "rejected";
  ratings?: number[];
  walletBalance?: number;
}

export interface BookingRequest {
  id: string;
  houseId: string;
  tenantId: string;
  landlordId: string;
  dateRequested: string;
  bookingDate: string;
  moveInDate: string;
  status: "pending" | "approved" | "rejected";
  notes?: string;
  tenantName: string;
  houseTitle: string;
  paymentMethod?: "mpesa" | "card" | "paypal" | "wallet";
  paymentStatus?: "pending" | "paid" | "failed";
}

export interface BNBListing {
  id: string;
  title: string;
  pricePerDay: number;
  location: string;
  images: string[];
  description: string;
  landlordId: string;
  amenities: string[];
  isAvailable: boolean;
  rating: number;
}

class Store {
  private properties: Property[] = [];
  private users: User[] = [];
  private bookings: BookingRequest[] = [];

  // --- Properties ---
  async getProperties(): Promise<Property[]> {
    try {
      const res = await fetch("/api/properties");
      if (!res.ok) throw new Error("Failed to fetch properties");
      const data = await res.json();

      // Transform data to match Property interface if needed
      // Prisma returns 'amenities' as string (JSON), we need to parse it
      this.properties = data.map((p: any) => ({
        ...p,
        amenities: JSON.parse(p.amenities || "[]"),
        rooms: p.rooms || [],
        inspectionLogs: p.inspections || [],
        furnishing: p.furnishing || undefined,
        interiorImages: p.interiorImages ? JSON.parse(p.interiorImages) : undefined,
        airbnbDetails: p.airbnbDetails ? JSON.parse(p.airbnbDetails) : undefined,
        coordinates: {
          lat: p.lat || -1.2921,
          lng: p.lng || 36.7825
        }
      }));

      return this.properties;
    } catch (error) {
      console.error("Error loading properties:", error);
      return [];
    }
  }

  getProperty(id: string) {
    return this.properties.find(p => p.id === id);
  }

  async deleteProperty(id: string) {
    try {
      await fetch(`/api/properties/${id}`, { method: "DELETE" });
      this.properties = this.properties.filter(p => p.id !== id);
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  }

  async addProperty(property: Property) {
    try {
      await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(property)
      });
      this.properties.push(property);
    } catch (error) {
      console.error("Error adding property:", error);
    }
  }

  getBNBListing(id: string): BNBListing | undefined {
    // Mock for build fix
    return {
      id,
      title: "Cozy Apartment in Kileleshwa",
      pricePerDay: 4500,
      location: "Kileleshwa, Nairobi",
      images: ["/images/placeholder.jpg"],
      description: "A beautiful space for your stay.",
      landlordId: "landlord1",
      amenities: ["Wifi", "Parking", "Security"],
      isAvailable: true,
      rating: 4.8
    };
  }

  getBNBListings(): BNBListing[] {
    return [
      {
        id: "1",
        title: "Cozy Apartment in Kileleshwa",
        pricePerDay: 4500,
        location: "Kileleshwa, Nairobi",
        images: ["/images/placeholder.jpg"],
        description: "A beautiful space for your stay.",
        landlordId: "landlord1",
        amenities: ["Wifi", "Parking", "Security"],
        isAvailable: true,
        rating: 4.8
      },
      {
        id: "2",
        title: "Modern Studio in Westlands",
        pricePerDay: 3500,
        location: "Westlands, Nairobi",
        images: ["/images/placeholder.jpg"],
        description: "Walking distance to malls.",
        landlordId: "landlord1",
        amenities: ["Wifi", "Gym", "Pool"],
        isAvailable: true,
        rating: 4.5
      }
    ];
  }

  // --- Users ---
  // For now, keep mock users or fetch from API if we implement user auth API
  getUsers() {
    return [
      {
        id: "tenant1",
        name: "John Doe",
        email: "tenant@example.com",
        role: "tenant",
        idVerified: true,
        kycStatus: "verified",
        walletBalance: 5000
      },
      {
        id: "landlord1",
        name: "Jane Smith",
        email: "landlord@example.com",
        role: "landlord",
        idVerified: true,
        kycStatus: "verified",
        walletBalance: 150000
      }
    ] as User[];
  }

  // --- Bookings ---
  async getBookings(userId: string, role: "tenant" | "landlord") {
    try {
      const res = await fetch(`/api/bookings?userId=${userId}&role=${role}`);
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data = await res.json();

      // Transform Prisma result to BookingRequest interface
      this.bookings = data.map((b: any) => ({
        id: b.id,
        houseId: b.propertyId,
        tenantId: b.tenantId,
        landlordId: b.landlordId,
        dateRequested: b.dateRequested,
        bookingDate: b.bookingDate,
        moveInDate: b.moveInDate || "",
        status: b.status,
        notes: b.notes,
        tenantName: b.tenant.name,
        houseTitle: b.property.title,
        paymentStatus: b.paymentStatus
      }));
      return this.bookings;
    } catch (error) {
      console.error("Error fetching bookings:", error);
      return [];
    }
  }

  async addBooking(booking: BookingRequest) {
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
      });
      if (res.ok) {
        const newBooking = await res.json();
        // Optimistically update or re-fetch
        this.bookings.push({ ...booking, id: newBooking.id });
      }
    } catch (error) {
      console.error("Error adding booking:", error);
    }
  }

  async updateBookingStatus(id: string, status: "approved" | "rejected") {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      // Optimistic update
      const booking = this.bookings.find(b => b.id === id);
      if (booking) booking.status = status;
    } catch (error) {
      console.error("Error updating booking status:", error);
    }
  }

  async updateBookingPaymentStatus(id: string, status: "pending" | "paid" | "failed") {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: status })
      });
      // Optimistic update
      const booking = this.bookings.find(b => b.id === id);
      if (booking) booking.paymentStatus = status;
    } catch (error) {
      console.error("Error updating payment status:", error);
    }
  }
}

export const store = new Store();


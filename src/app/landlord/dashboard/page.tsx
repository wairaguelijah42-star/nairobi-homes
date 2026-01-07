"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Users, Calendar, TrendingUp, Plus, List } from "lucide-react";
import Link from "next/link";
import { store } from "@/lib/store";
import { useEffect, useState } from "react";
import { VerificationModal } from "@/components/VerificationModal";

export default function LandlordDashboard() {
    const [stats, setStats] = useState({
        properties: 0,
        tenants: 0,
        requests: 0,
        occupancy: 0
    });

    useEffect(() => {
        const loadDashboardData = async () => {
            // In a real app, we'd filter by logged-in landlord ID (mocking 'landlord1' for now)
            const properties = await store.getProperties();
            const bookings = await store.getBookings("landlord1", "landlord");

            setStats({
                properties: properties.length,
                tenants: 12, // Mock active tenants
                requests: bookings.filter(b => b.status === "pending").length,
                occupancy: 85 // Mock percentage
            });
        };

        loadDashboardData();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Top Nav for Landlord */}
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Landlord Portal</h1>
                    <nav className="flex gap-4">
                        <Link href="/landlord/dashboard" className="hover:text-blue-400">Dashboard</Link>
                        <Link href="/landlord/listings" className="hover:text-blue-400">Listings</Link>
                        <Link href="/landlord/requests" className="hover:text-blue-400">Requests</Link>
                        <Link href="/landlord/calendar" className="hover:text-blue-400">Calendar</Link>
                        <Link href="/landlord/analytics" className="hover:text-blue-400">Analytics</Link>
                        <Link href="/" className="hover:text-blue-400">Public Site</Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4 flex-1">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-900">Dashboard Overview</h2>
                    <div className="flex gap-4">
                        <VerificationModal />
                        <Link href="/landlord/listings/new">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <Plus className="mr-2 h-4 w-4" /> Add Property
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                            <Home className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.properties}</div>
                            <p className="text-xs text-slate-500">+1 from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
                            <Users className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.tenants}</div>
                            <p className="text-xs text-slate-500">+2 new this month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                            <Calendar className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.requests}</div>
                            <p className="text-xs text-slate-500">Requires attention</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
                            <TrendingUp className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.occupancy}%</div>
                            <p className="text-xs text-slate-500">+4% from last month</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <Link href="/landlord/requests">
                            <CardHeader>
                                <CardTitle>Manage Requests</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 mb-4">You have {stats.requests} pending booking requests waiting for your approval.</p>
                                <Button variant="outline" className="w-full">View Requests</Button>
                            </CardContent>
                        </Link>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <Link href="/landlord/listings">
                            <CardHeader>
                                <CardTitle>My Listings</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 mb-4">Manage your {stats.properties} active property listings, edit details, or update availability.</p>
                                <Button variant="outline" className="w-full">View Listings</Button>
                            </CardContent>
                        </Link>
                    </Card>
                </div>
            </main>
        </div>
    );
}

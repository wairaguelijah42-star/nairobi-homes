"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Heart, Calendar } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function TenantDashboard() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="container mx-auto py-10 px-4 flex-1">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">My Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <Link href="/tenant/bookings">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">My Bookings</CardTitle>
                                <Calendar className="h-4 w-4 text-slate-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Check Status</div>
                                <p className="text-xs text-slate-500">View your viewing requests</p>
                            </CardContent>
                        </Link>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <Link href="/tenant/favorites">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Saved Homes</CardTitle>
                                <Heart className="h-4 w-4 text-slate-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Favorites</div>
                                <p className="text-xs text-slate-500">Homes you liked</p>
                            </CardContent>
                        </Link>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow cursor-pointer bg-primary text-white">
                        <Link href="/">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-white">Find a Home</CardTitle>
                                <Search className="h-4 w-4 text-white" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Search Now</div>
                                <p className="text-xs text-slate-200">Browse new listings</p>
                            </CardContent>
                        </Link>
                    </Card>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-xl font-bold mb-4">Recommended for you</h2>
                    <p className="text-slate-500">Based on your recent searches...</p>
                    <div className="mt-4">
                        <Link href="/">
                            <Button variant="outline">Browse Listings</Button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

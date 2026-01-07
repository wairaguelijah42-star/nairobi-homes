"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Line, LineChart } from "recharts";

const data = [
    { name: "Jan", revenue: 4000, occupancy: 80 },
    { name: "Feb", revenue: 3000, occupancy: 75 },
    { name: "Mar", revenue: 2000, occupancy: 60 },
    { name: "Apr", revenue: 2780, occupancy: 70 },
    { name: "May", revenue: 1890, occupancy: 50 },
    { name: "Jun", revenue: 2390, occupancy: 65 },
    { name: "Jul", revenue: 3490, occupancy: 78 },
];

export default function AnalyticsPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link href="/landlord/dashboard">
                            <Button variant="ghost" size="icon" className="text-white hover:text-blue-400">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        <h1 className="text-xl font-bold">Business Analytics</h1>
                    </div>
                </div>
            </header>

            <main className="container mx-auto py-10 px-4 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Revenue Overview (KSh)</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="revenue" fill="#2563eb" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Occupancy Rate (%)</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="occupancy" stroke="#16a34a" />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Automated Rent Forecast</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                                <h4 className="font-bold text-purple-800">Predicted Revenue (Next Month)</h4>
                                <p className="text-2xl font-bold text-purple-600">KSh 4,200</p>
                                <p className="text-sm text-purple-500">Based on current occupancy trends (+5%)</p>
                            </div>
                            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                                <h4 className="font-bold text-orange-800">Suggested Price Adjustment</h4>
                                <p className="text-2xl font-bold text-orange-600">+2%</p>
                                <p className="text-sm text-orange-500">Demand in your area is rising.</p>
                            </div>
                            <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                                <h4 className="font-bold text-teal-800">Occupancy Forecast</h4>
                                <p className="text-2xl font-bold text-teal-600">82%</p>
                                <p className="text-sm text-teal-500">Expected to increase by 4%.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Performance Insights</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                                <h4 className="font-bold text-blue-800">Revenue Growth</h4>
                                <p className="text-blue-600">Your revenue has increased by 15% compared to last month.</p>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                <h4 className="font-bold text-green-800">Occupancy Stability</h4>
                                <p className="text-green-600">Occupancy rates are stable at 78%, which is 5% above the area average.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

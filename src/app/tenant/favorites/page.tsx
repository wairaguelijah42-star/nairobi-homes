"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function FavoritesPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="container mx-auto py-20 px-4 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">Your Favorites</h1>
                <p className="text-slate-500 mb-8">You haven't saved any homes yet.</p>
                <Link href="/">
                    <Button>Start Exploring</Button>
                </Link>
            </main>
        </div>
    );
}

"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { checkUserRole } from "@/lib/actions/auth"; // We might need a client-side way or just store in metadata

type UserRole = "client" | "landlord" | "tenant"; // Standardize on tenant/landlord. 

// Augment our User type to include Supabase fields if needed, or just map it.
interface User {
    name: string;
    role: "tenant" | "landlord";
    id: string;
    email: string;
    idVerified?: boolean; // For compat with VerificationModal
}

interface AuthContextType {
    user: User | null;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const initializeAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                // In a real app we'd fetch the user profile from DB to get the name and role.
                // For now, we'll try to get it from metadata or default to tenant if missing
                const metadata = session.user.user_metadata;
                setUser({
                    id: session.user.id,
                    email: session.user.email!,
                    name: metadata.name || session.user.email?.split('@')[0] || "User",
                    role: metadata.role || "tenant"
                });
            }
            setIsLoading(false);
        };

        initializeAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                const metadata = session.user.user_metadata;
                setUser({
                    id: session.user.id,
                    email: session.user.email!,
                    name: metadata.name || session.user.email?.split('@')[0] || "User",
                    role: metadata.role || "tenant"
                });
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        window.location.href = "/"; // Force refresh/redirect
    };

    return (
        <AuthContext.Provider value={{ user, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

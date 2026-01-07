"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Menu, Home, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isLoaded } = useUser();
    const { signOut } = useClerk();
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/listings", label: "Listings" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    const router = useRouter();

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between">
                <Link
                    href="/"
                    className="flex items-center gap-2 font-bold text-xl text-primary"
                >
                    <Home className="h-6 w-6" />
                    <span>Nairobi Homes</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    ))}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={user.imageUrl} />
                                    <AvatarFallback>{user.fullName?.[0] || user.emailAddresses[0]?.emailAddress[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{user.fullName || user.emailAddresses[0]?.emailAddress}</span>
                                    <span className="text-xs text-muted-foreground capitalize">
                                        {user.publicMetadata?.role as string || 'tenant'}
                                    </span>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => signOut()}>
                                <LogOut className="h-5 w-5" />
                            </Button>
                        </div>
                    ) : (
                        <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                            <DialogTrigger asChild>
                                <Button>Login</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Welcome Back</DialogTitle>
                                    <DialogDescription>
                                        Choose your account type to continue
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="flex flex-col gap-4 mt-4">
                                    <Button
                                        variant="outline"
                                        className="h-20 text-lg"
                                        asChild
                                        onClick={() => setIsLoginOpen(false)}
                                    >
                                        <Link href="/login">I am a Tenant</Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="h-20 text-lg"
                                        asChild
                                        onClick={() => setIsLoginOpen(false)}
                                    >
                                        <Link href="/landlord/login">I am a Landlord</Link>
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    )}
                </div>

                {/* Mobile Nav */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right">
                        <div className="flex flex-col gap-4 mt-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {user ? (
                                <div className="flex flex-col gap-4 mt-4 border-t pt-4">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={user.imageUrl} />
                                            <AvatarFallback>{user.fullName?.[0] || user.emailAddresses[0]?.emailAddress[0]}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium">{user.fullName || user.emailAddresses[0]?.emailAddress}</span>
                                            <span className="text-xs text-muted-foreground capitalize">
                                                {user.publicMetadata?.role as string || 'tenant'}
                                            </span>
                                        </div>
                                    </div>
                                    <Button variant="outline" onClick={() => signOut()}>Logout</Button>
                                </div>
                            ) : (
                                <Button className="w-full" onClick={() => {
                                    setIsOpen(false);
                                    setIsLoginOpen(true);
                                }}>Login</Button>
                            )}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}

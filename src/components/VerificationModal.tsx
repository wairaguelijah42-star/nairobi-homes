"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck, Upload, Loader2, CheckCircle } from "lucide-react";
import { useUser } from "@clerk/nextjs";

export function VerificationModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState<"idle" | "uploading" | "verifying" | "success">("idle");
    const { user } = useUser();

    if (user?.publicMetadata?.idVerified) return null;

    const handleUpload = () => {
        setStatus("uploading");
        setTimeout(() => {
            setStatus("verifying");
            setTimeout(() => {
                setStatus("success");
                // In a real app, update user state here
            }, 2000);
        }, 1500);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50">
                    <ShieldCheck className="h-4 w-4" />
                    Verify Identity
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Identity Verification</DialogTitle>
                    <DialogDescription>
                        To prevent fraud and ensure safety, we require all users to verify their identity.
                    </DialogDescription>
                </DialogHeader>

                {status === "idle" && (
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="id-number">National ID / Passport Number</Label>
                            <Input id="id-number" placeholder="Enter ID Number" />
                        </div>
                        <div className="grid gap-2">
                            <Label>Upload ID Document</Label>
                            <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-slate-50 transition-colors">
                                <Upload className="h-8 w-8 mx-auto text-slate-400 mb-2" />
                                <p className="text-sm text-slate-500">Click to upload front side</p>
                            </div>
                        </div>
                    </div>
                )}

                {(status === "uploading" || status === "verifying") && (
                    <div className="py-10 text-center space-y-4">
                        <Loader2 className="h-10 w-10 animate-spin mx-auto text-blue-600" />
                        <p className="text-slate-600">
                            {status === "uploading" ? "Uploading documents..." : "Verifying identity with government database..."}
                        </p>
                    </div>
                )}

                {status === "success" && (
                    <div className="py-10 text-center space-y-4">
                        <CheckCircle className="h-12 w-12 mx-auto text-green-600" />
                        <h3 className="font-bold text-lg text-green-600">Verification Successful!</h3>
                        <p className="text-slate-600">Your identity has been verified. You now have the Verified Badge.</p>
                    </div>
                )}

                <DialogFooter>
                    {status === "idle" && (
                        <Button onClick={handleUpload} className="w-full">Submit for Verification</Button>
                    )}
                    {status === "success" && (
                        <Button onClick={() => setIsOpen(false)} className="w-full">Close</Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

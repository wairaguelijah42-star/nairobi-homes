import { SignUp } from "@clerk/nextjs";

export default function LandlordRegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
            <SignUp
                appearance={{
                    elements: {
                        rootBox: "mx-auto",
                        card: "shadow-lg border-slate-800 bg-slate-950",
                        headerTitle: "text-white",
                        headerSubtitle: "text-slate-400",
                        formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
                        footerActionLink: "text-blue-400 hover:text-blue-300"
                    }
                }}
                routing="path"
                path="/landlord/register"
                signInUrl="/landlord/login"
                afterSignUpUrl="/landlord/dashboard"
            />
        </div>
    );
}

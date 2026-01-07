import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <SignIn
                appearance={{
                    elements: {
                        rootBox: "mx-auto",
                        card: "shadow-lg"
                    }
                }}
                routing="path"
                path="/login"
                signUpUrl="/register"
                afterSignInUrl="/tenant/dashboard"
            />
        </div>
    );
}

import { Navbar } from "@/components/navbar";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />
            <div className="container mx-auto py-16 px-4">
                <h1 className="text-4xl font-bold text-slate-900 mb-6">About Nairobi Homes</h1>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 prose max-w-none">
                    <p className="text-lg text-slate-600 mb-4">
                        Nairobi Homes is the premier platform for finding and booking residential properties in Nairobi.
                        We connect tenants with verified landlords, ensuring a safe, transparent, and seamless rental experience.
                    </p>
                    <p className="text-lg text-slate-600 mb-4">
                        Whether you are looking for a cozy bedsitter, a modern apartment, or a luxury home, we have listings
                        across all major neighborhoods including Kilimani, Westlands, Lavington, and Roysambu.
                    </p>
                    <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Our Mission</h2>
                    <p className="text-lg text-slate-600">
                        To revolutionize the real estate market in Kenya by providing a trustworthy digital platform that
                        simplifies the search for quality housing.
                    </p>
                </div>
            </div>
        </div>
    );
}

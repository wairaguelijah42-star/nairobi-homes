import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const priceData = [
    { area: "Kilimani", bedsitter: "25,000", oneBed: "45,000", twoBed: "75,000", bnb: "5,000" },
    { area: "Kileleshwa", bedsitter: "22,000", oneBed: "40,000", twoBed: "70,000", bnb: "4,500" },
    { area: "Westlands", bedsitter: "30,000", oneBed: "55,000", twoBed: "85,000", bnb: "6,000" },
    { area: "Lavington", bedsitter: "25,000", oneBed: "50,000", twoBed: "80,000", bnb: "5,500" },
    { area: "Parklands", bedsitter: "20,000", oneBed: "40,000", twoBed: "65,000", bnb: "4,000" },
    { area: "Ngara", bedsitter: "15,000", oneBed: "25,000", twoBed: "40,000", bnb: "3,000" },
    { area: "South B", bedsitter: "12,000", oneBed: "20,000", twoBed: "35,000", bnb: "2,500" },
    { area: "South C", bedsitter: "15,000", oneBed: "25,000", twoBed: "45,000", bnb: "3,500" },
    { area: "Roysambu", bedsitter: "10,000", oneBed: "16,000", twoBed: "28,000", bnb: "2,000" },
    { area: "Kasarani", bedsitter: "8,000", oneBed: "14,000", twoBed: "22,000", bnb: "1,800" },
    { area: "Buruburu", bedsitter: "9,000", oneBed: "15,000", twoBed: "25,000", bnb: "2,000" },
    { area: "Ruaka", bedsitter: "12,000", oneBed: "20,000", twoBed: "35,000", bnb: "2,500" },
];

export default function PricesPage() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />
            <div className="container mx-auto py-10 px-4">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Nairobi Rent Price Guide</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Average monthly rent prices for different property types across Nairobi's most popular neighborhoods.
                        <span className="block text-sm mt-2 text-slate-500">*Prices are estimates based on current market listings.</span>
                    </p>
                </div>

                <Card className="overflow-hidden">
                    <CardHeader className="bg-slate-900 text-white">
                        <CardTitle>Average Market Rates (KES)</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-slate-100 hover:bg-slate-100">
                                    <TableHead className="font-bold text-slate-900">Area</TableHead>
                                    <TableHead className="font-bold text-slate-900">Bedsitter</TableHead>
                                    <TableHead className="font-bold text-slate-900">1 Bedroom</TableHead>
                                    <TableHead className="font-bold text-slate-900">2 Bedroom</TableHead>
                                    <TableHead className="font-bold text-slate-900">BNB (Daily)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {priceData.map((row, index) => (
                                    <TableRow key={row.area} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                                        <TableCell className="font-medium">{row.area}</TableCell>
                                        <TableCell>{row.bedsitter}</TableCell>
                                        <TableCell>{row.oneBed}</TableCell>
                                        <TableCell>{row.twoBed}</TableCell>
                                        <TableCell>{row.bnb}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

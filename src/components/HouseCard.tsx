import { Bath, Bed, MapPin, ShieldCheck } from "lucide-react"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import Link from "next/link"
import { Button } from "./ui/button"

interface HouseCardProps {
  id: string;
  image: string;
  title: string;
  isAvailable: boolean;
  type: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  isVerified?: boolean;
  furnishing?: string | null;
  airbnbDetails?: {
    isAirbnb: boolean;
    pricePerNight: number;
    host: any;
    availabilityDates: string[];
  } | null;
}

const HouseCard = ({ id, image, title, isAvailable, type, location, price, bedrooms, bathrooms, isVerified, furnishing, airbnbDetails }: HouseCardProps) => {
  const isAirbnb = !!airbnbDetails?.isAirbnb;
  const displayPrice = isAirbnb ? airbnbDetails.pricePerNight : price;
  const priceLabel = isAirbnb ? "night" : "month";

  return (
    <Card key={id} className="overflow-hidden hover:shadow-lg transition-shadow group h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <Badge className="bg-white/90 text-slate-900 hover:bg-white">
            {type}
          </Badge>
          {furnishing === "Furnished" && (
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
              Furnished
            </Badge>
          )}
        </div>

        {isVerified && (
          <Badge className="absolute bottom-3 left-3 bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" /> Verified
          </Badge>
        )}
        {!isAvailable && (
          <Badge variant="destructive" className="absolute top-3 left-3">
            Booked
          </Badge>
        )}
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg line-clamp-1">{title}</CardTitle>
            <p className="text-sm text-slate-500 flex items-center mt-1">
              <MapPin className="h-3 w-3 mr-1" /> {location}
            </p>
          </div>
          <div className="text-right whitespace-nowrap pl-2">
            <p className="font-bold text-primary">KSh {displayPrice.toLocaleString()}</p>
            <p className="text-xs text-slate-500">/{priceLabel}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex gap-4 text-sm text-slate-600">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            {type === "Studio" || type === "Bedsitter" ? type : `${bedrooms} Bed`}
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" /> {bathrooms} Bath
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/listings/${id}`} className="w-full">
          <Button className="w-full">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

export default HouseCard
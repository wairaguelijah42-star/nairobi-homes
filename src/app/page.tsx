"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Bed, Bath, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { store } from "@/lib/store";
import { Property } from "@/lib/data";

export default function Home() {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);

  useEffect(() => {
    const fetchProps = async () => {
      const props = await store.getProperties();
      setFeaturedProperties(props.slice(0, 3));
    };
    fetchProps();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero Section - Full Screen Minimal */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background with Image Fallback */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1600596542815-e328d4de4bf7?q=80&w=2560&auto=format&fit=crop"
          >
            <source src="https://player.vimeo.com/external/370467553.hd.mp4?s=e90dcaba73c19e0e36f03406b47bbd6a92d0f0b0&profile_id=175" type="video/mp4" />
          </video>
          {/* Fallback for browsers that don't support video */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-e328d4de4bf7?q=80&w=2560&auto=format&fit=crop")',
              display: 'none'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 container px-6 mx-auto text-center max-w-5xl">
          <motion.h1
            className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            Find Your Dream Home
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white/90 font-light mb-16 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          >
            Discover exceptional properties in Nairobi's finest neighborhoods
          </motion.p>

          {/* Minimal Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-full p-2 shadow-2xl flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Location"
                  className="pl-14 h-14 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-lg rounded-full"
                />
              </div>
              <div className="flex-1 relative">
                <Bed className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Property Type"
                  className="pl-14 h-14 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-lg rounded-full"
                />
              </div>
              <Button size="lg" className="h-14 px-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium text-lg transition-all">
                <Search className="mr-2 h-5 w-5" /> Search
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Properties - Minimal Design */}
      <section className="py-32 container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <motion.h2
                className="text-5xl font-bold text-slate-900 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Featured Properties
              </motion.h2>
              <motion.p
                className="text-slate-500 text-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Handpicked homes for you
              </motion.p>
            </div>
            <Link href="/search">
              <Button variant="ghost" className="text-slate-900 hover:text-slate-700 text-lg">
                View All <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                className="group cursor-pointer"
              >
                <Link href={`/listings/${property.id}`}>
                  <div className="relative h-80 overflow-hidden rounded-3xl mb-6">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="text-white text-3xl font-bold mb-2">
                        KES {property.price.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-slate-600 transition-colors">
                    {property.title}
                  </h3>

                  <div className="flex items-center text-slate-500 mb-4">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span className="text-lg">{property.location}</span>
                  </div>

                  <div className="flex items-center gap-6 text-slate-600">
                    <span className="flex items-center text-lg">
                      <Bed className="h-5 w-5 mr-2" /> {property.bedrooms}
                    </span>
                    <span className="flex items-center text-lg">
                      <Bath className="h-5 w-5 mr-2" /> {property.bathrooms}
                    </span>
                    <span className="text-lg text-slate-400">{property.type}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods - Minimal Grid */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold text-slate-900 mb-6">Explore Neighborhoods</h2>
              <p className="text-slate-500 text-xl max-w-2xl mx-auto">
                Discover the perfect area that matches your lifestyle
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: "Kilimani", img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop", count: "120+" },
                { name: "Westlands", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop", count: "95+" },
                { name: "Lavington", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop", count: "78+" },
                { name: "Roysambu", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop", count: "110+" }
              ].map((area, index) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Link href={`/search?search=${area.name}`} className="group block">
                    <div className="relative h-96 overflow-hidden rounded-3xl">
                      <img
                        src={area.img}
                        alt={area.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-8 left-8">
                        <h3 className="text-4xl font-bold text-white mb-2">{area.name}</h3>
                        <p className="text-white/80 text-lg">{area.count} Properties</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

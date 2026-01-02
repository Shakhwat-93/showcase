"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, MapPin, Bed, Bath, Square, Heart } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RealEstateDemo() {
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".header-content", {
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2
            });

            gsap.utils.toArray<HTMLElement>(".property-card").forEach((card, i) => {
                gsap.from(card, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: ".listings-section",
                        start: "top 75%"
                    }
                });
            });
        }, headerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={headerRef} className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] font-serif">

            <nav className="absolute top-0 w-full z-50 p-8 flex justify-between items-center text-white mix-blend-difference">
                <Link href="/" className="flex items-center gap-2 uppercase tracking-widest text-xs font-bold hover:text-white/70">
                    <ArrowLeft size={16} /> Exit
                </Link>
                <div className="text-2xl font-bold uppercase tracking-widest border-2 border-white px-4 py-1">ESTATE.</div>
                <div className="uppercase tracking-widest text-xs font-bold">Beverly Hills, CA</div>
            </nav>

            {/* Hero */}
            <header className="h-[90vh] relative overflow-hidden flex items-end p-8 md:p-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop"
                        alt="Mansion"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 text-white w-full flex justify-between items-end header-content">
                    <div>
                        <div className="flex items-center gap-2 text-white/80 mb-4 uppercase tracking-wider text-sm">
                            <MapPin size={16} /> 1288 Sunset Blvd, Los Angeles
                        </div>
                        <h1 className="text-6xl md:text-8xl font-thin tracking-tight mb-2">The Glass <br /> Pavilion</h1>
                    </div>
                    <div className="hidden md:block text-right">
                        <div className="text-5xl font-light mb-2">$24,500,000</div>
                        <div className="text-white/60 uppercase tracking-widest text-sm">Listed Today</div>
                    </div>
                </div>
            </header>

            {/* Listings */}
            <section className="py-24 listings-section">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <h2 className="text-4xl font-light">Curated Residences</h2>
                        <span className="text-sm uppercase tracking-widest underline cursor-pointer">View Map</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { name: "Villa Azure", location: "Malibu, CA", price: "$18,900,000", img: "https://images.unsplash.com/photo-1600596542815-22b4899975d6?q=80&w=2675&auto=format&fit=crop" },
                            { name: "Modern Loft", location: "Tribeca, NY", price: "$6,500,000", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop" },
                            { name: "Desert Oasis", location: "Palm Springs, CA", price: "$4,200,000", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop" },
                        ].map((home, i) => (
                            <div key={i} className="property-card group cursor-pointer">
                                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                                    <img src={home.img} alt={home.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <button className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-red-500 transition-colors">
                                        <Heart size={18} />
                                    </button>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-2xl font-light mb-1">{home.name}</h3>
                                        <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">{home.location}</p>
                                        <div className="flex gap-4 text-xs text-gray-400 uppercase tracking-widest">
                                            <span className="flex items-center gap-1"><Bed size={14} /> 5</span>
                                            <span className="flex items-center gap-1"><Bath size={14} /> 6</span>
                                            <span className="flex items-center gap-1"><Square size={14} /> 4,200</span>
                                        </div>
                                    </div>
                                    <div className="text-xl font-medium">{home.price}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="bg-[#1A1A1A] text-white py-12 text-center text-xs uppercase tracking-widest">
                Designed and Developed by Nexova
            </footer>

        </div>
    );
}

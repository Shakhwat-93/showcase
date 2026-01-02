"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ShoppingBag, Star, Plus } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RestaurantDemo() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-content > *", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power3.out"
            });

            gsap.utils.toArray<HTMLElement>(".menu-item").forEach((item, i) => {
                gsap.from(item, {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    delay: i * 0.05,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".menu-section",
                        start: "top 70%",
                    }
                });
            });

        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-[#121212] text-[#E0E0E0] font-sans selection:bg-orange-500/30">

            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
                <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-xs uppercase tracking-widest">
                    <ArrowLeft size={16} /> Exit
                </Link>
                <div className="text-xl font-bold tracking-widest text-[#FF5500]">OISHII</div>
                <div className="relative">
                    <ShoppingBag className="text-white hover:text-[#FF5500] transition-colors" size={24} />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF5500] rounded-full text-[10px] flex items-center justify-center text-black font-bold">2</span>
                </div>
            </nav>

            {/* Hero */}
            <header ref={heroRef} className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2670&auto=format&fit=crop"
                        alt="Sushi"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent" />
                </div>

                <div className="relative z-10 text-center hero-content max-w-3xl px-6">
                    <span className="text-[#FF5500] text-sm uppercase tracking-[0.3em] font-bold mb-4 block">Taste the Art</span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Culinary Perfection.</h1>
                    <p className="text-lg text-white/70 mb-10 leading-relaxed">
                        Experience the finest fusion cuisine in the heart of the city.
                        Locally sourced, masterfully crafted.
                    </p>
                    <button className="bg-[#FF5500] text-black px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white hover:scale-105 transition-all">
                        Book a Table
                    </button>
                </div>
            </header>

            {/* Menu Highlights */}
            <section className="py-20 menu-section">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-bold">Chef's Specials</h2>
                        <button className="text-[#FF5500] text-sm uppercase tracking-wider hover:text-white transition-colors">View Full Menu</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Tuna Sashimi", price: "$24", desc: "Bluefin tuna, wasabi, ginger", img: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=2669&auto=format&fit=crop" },
                            { name: "Wagyu Steak", price: "$85", desc: "A5 Grade Wagyu, truffle sauce", img: "https://images.unsplash.com/photo-1544025162-d76690b67f14?q=80&w=2574&auto=format&fit=crop" },
                            { name: "Dragon Roll", price: "$18", desc: "Eel, avocado, cucumber", img: "https://images.unsplash.com/photo-1579584425555-d3715df028eb?q=80&w=2675&auto=format&fit=crop" },
                            { name: "Ramen Bowl", price: "$22", desc: "Pork belly, egg, nori", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=2670&auto=format&fit=crop" },
                            { name: "Salmon Nigiri", price: "$16", desc: "Fresh salmon on rice", img: "https://images.unsplash.com/photo-1583623025817-d180a4795946?q=80&w=2671&auto=format&fit=crop" },
                            { name: "Matcha Cake", price: "$12", desc: "Green tea sponge, cream", img: "https://images.unsplash.com/photo-1563729768601-d60d4064ee95?q=80&w=2544&auto=format&fit=crop" }
                        ].map((item, i) => (
                            <div key={i} className="menu-item bg-[#1A1A1A] rounded-2xl overflow-hidden hover:bg-[#222] transition-colors group cursor-pointer border border-white/5 hover:border-[#FF5500]/30">
                                <div className="h-48 overflow-hidden relative">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-[#FF5500] px-3 py-1 rounded-full text-sm font-bold">
                                        {item.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold">{item.name}</h3>
                                        <div className="flex text-yellow-500 gap-0.5">
                                            <Star size={14} fill="currentColor" />
                                            <Star size={14} fill="currentColor" />
                                            <Star size={14} fill="currentColor" />
                                            <Star size={14} fill="currentColor" />
                                            <Star size={14} fill="currentColor" />
                                        </div>
                                    </div>
                                    <p className="text-white/50 text-sm mb-6">{item.desc}</p>
                                    <button className="w-full py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 hover:bg-[#FF5500] hover:text-black hover:border-[#FF5500] transition-colors font-semibold text-sm">
                                        <Plus size={16} /> Add to Order
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="py-12 text-center text-[#E0E0E0]/30 text-xs uppercase tracking-widest border-t border-white/5 mx-6">
                Designed and Developed by Nexova
            </footer>
        </div>
    );
}

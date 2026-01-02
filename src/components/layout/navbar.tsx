"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const nav = navRef.current;

        // Initial Reveal
        gsap.fromTo(nav,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.5 }
        );

        let lastScroll = 0;

        const handleScroll = () => {
            const currentScroll = window.scrollY;

            if (currentScroll > lastScroll && currentScroll > 50) {
                // Scrolling down - hide
                gsap.to(nav, { y: -100, duration: 0.4, ease: "power2.inOut" });
            } else {
                // Scrolling up - show
                gsap.to(nav, { y: 0, duration: 0.4, ease: "power2.inOut" });
            }

            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            ref={navRef}
            className={cn(
                "fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none"
            )}
        >
            <nav className="pointer-events-auto glass-panel rounded-full px-8 py-3 flex items-center gap-12 shadow-2xl shadow-black/20">
                <Link href="/" className="group flex items-center gap-2 text-xl font-bold tracking-tighter hover:text-white/80 transition-colors">
                    <div className="w-8 h-8 relative">
                        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white group-hover:text-blue-400 transition-colors duration-500">
                            <path d="M10 30L20 10L30 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 10L20 30L30 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-50" />
                        </svg>
                    </div>
                    NEXOVA
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
                    {["Collections", "Atelier", "About", "Journal"].map((item) => (
                        <Link
                            key={item}
                            href={`/${item.toLowerCase()}`}
                            className="hover:text-white transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-6 text-white/80">
                    <button className="hover:text-white transition-colors">
                        <Search size={20} strokeWidth={1.5} />
                    </button>
                    <button className="hover:text-white transition-colors relative">
                        <ShoppingBag size={20} strokeWidth={1.5} />
                        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-white text-[8px] font-bold text-black">
                            2
                        </span>
                    </button>
                    <button className="md:hidden hover:text-white transition-colors">
                        <Menu size={20} strokeWidth={1.5} />
                    </button>
                </div>
            </nav>
        </header>
    );
}

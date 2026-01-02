"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FashionHome() {
    const heroRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    // Video Ref (Mocking video with image for now, can swap if user provides video)

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Hero Text Reveal
            gsap.from(".hero-char", {
                y: 150,
                opacity: 0,
                rotateX: -45,
                stagger: 0.05,
                duration: 1.5,
                ease: "power4.out",
                delay: 0.2
            });

            // Parallax
            gsap.to(".hero-bg", {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });

            // Reveal Sections
            gsap.utils.toArray<HTMLElement>(".reveal-section").forEach(section => {
                gsap.from(section.children, {
                    y: 50,
                    opacity: 0,
                    stagger: 0.2,
                    duration: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: "top 75%",
                    }
                });
            });

        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen">

            {/* Hero */}
            <section ref={heroRef} className="h-screen w-full relative overflow-hidden flex items-center justify-center text-center">
                <div className="hero-bg absolute inset-0 w-full h-[130%] bg-black">
                    <img
                        src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2574&auto=format&fit=crop"
                        alt="Hero"
                        className="w-full h-full object-cover opacity-70"
                    />
                    {/* Video simulation: Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-500 bg-black/20 cursor-pointer">
                        <div className="w-20 h-20 rounded-full border border-white flex items-center justify-center backdrop-blur-sm">
                            <Play fill="white" className="ml-1" />
                        </div>
                    </div>
                </div>

                <div ref={textRef} className="relative z-10 text-white mix-blend-overlay flex flex-col items-center max-w-[90vw]">
                    <p className="text-xs md:text-sm uppercase tracking-[0.6em] mb-8 overflow-hidden">
                        <span className="hero-char inline-block">Spring</span>
                        <span className="hero-char inline-block">&nbsp;/&nbsp;</span>
                        <span className="hero-char inline-block">Summer</span>
                        <span className="hero-char inline-block">&nbsp;2026</span>
                    </p>
                    <h1 className="text-[12vw] leading-[0.8] font-thin tracking-tighter flex flex-wrap justify-center gap-x-4 md:gap-x-8 overflow-hidden">
                        {"ETHEREAL".split("").map((char, i) => (
                            <span key={i} className="hero-char inline-block">{char}</span>
                        ))}
                    </h1>
                    <div className="mt-12 overflow-hidden">
                        <Link href="/demos/fashion/shop" className="hero-char inline-block px-12 py-4 text-xs tracking-[0.25em] uppercase border border-white/30 hover:bg-white hover:text-black transition-all duration-500 rounded-full">
                            Explore Campaign
                        </Link>
                    </div>
                </div>
            </section>

            {/* Introduction / Brand Story */}
            <section className="py-32 bg-[#F9F8F6] reveal-section">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <span className="text-xs uppercase tracking-widest text-[#AB9E8E] mb-6 block">The Vision</span>
                    <h2 className="text-3xl md:text-5xl font-serif italic leading-tight mb-8">
                        "Clothes mean nothing until someone lives in them. We create not just fabric, but moments."
                    </h2>
                    <p className="text-[#121212]/60 leading-relaxed mx-auto max-w-2xl mb-12">
                        Founded in Paris, Lumière bridges the gap between digital innovation and traditional craftsmanship.
                        Every stitch tells a story of sustainable luxury.
                    </p>
                    <Link href="/demos/fashion/about" className="text-xs uppercase font-bold tracking-widest border-b border-black pb-1 hover:text-[#AB9E8E] hover:border-[#AB9E8E] transition-colors">
                        Read Our Story
                    </Link>
                </div>
            </section>

            {/* New Collection Grid */}
            <section className="py-20 reveal-section">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="flex justify-between items-end mb-16">
                        <h2 className="text-4xl font-light">New Arrivals</h2>
                        <Link href="/demos/fashion/shop" className="text-sm uppercase tracking-widest underline decoration-[#1A1A1A]/30 hover:text-[#AB9E8E] transition-colors">Shop All</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { name: "Silk Trench", price: "$890", img: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=988&auto=format&fit=crop" },
                            { name: "Velvet Blazer", price: "$1,200", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1083&auto=format&fit=crop" },
                            { name: "Noir Dress", price: "$650", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2546&auto=format&fit=crop" },
                            { name: "Cashmere Knit", price: "$450", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=2597&auto=format&fit=crop" }
                        ].map((item, i) => (
                            <Link href="/demos/fashion/product" key={i} className="group cursor-pointer">
                                <div className="aspect-[3/4] overflow-hidden mb-4 relative bg-stone-200">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-xs font-bold px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">NEW</div>
                                </div>
                                <h3 className="uppercase tracking-wide text-xs font-bold mb-1 group-hover:text-[#AB9E8E] transition-colors">{item.name}</h3>
                                <p className="text-sm font-serif italic text-gray-500">{item.price}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lookbook Teaser */}
            <section className="h-[80vh] relative reveal-section flex items-center overflow-hidden my-20">
                <div className="absolute inset-0">
                    <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2673&auto=format&fit=crop" className="w-full h-full object-cover" alt="Lookbook" />
                    <div className="absolute inset-0 bg-black/40" />
                </div>
                <div className="relative z-10 container mx-auto px-6 text-white grid grid-cols-1 md:grid-cols-2">
                    <div className="md:col-start-2">
                        <span className="text-xs uppercase tracking-widest mb-6 block opacity-80">Editorial</span>
                        <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Shadows & <br />Silhouettes</h2>
                        <p className="max-w-md opacity-70 mb-10 leading-relaxed">
                            A visual exploration of form, texture, and light. Our latest editorial campaign shot in Milan.
                        </p>
                        <Link href="/demos/fashion/lookbook" className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest hover:gap-6 transition-all">
                            View Lookbook <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

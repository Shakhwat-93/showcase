"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FashionLookbook() {
    const panelsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray<HTMLElement>(".look-panel");

            panels.forEach((panel, i) => {
                ScrollTrigger.create({
                    trigger: panel,
                    start: "top top",
                    pin: true,
                    pinSpacing: false
                });
            });

        }, panelsRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={panelsRef} className="bg-black text-white">

            {[
                {
                    title: "Shadow Play",
                    sub: "Volume I",
                    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop",
                    desc: "An exploration of darkness and light. The collection focuses on silhouette and texture."
                },
                {
                    title: "Urban Decay",
                    sub: "Volume II",
                    img: "https://images.unsplash.com/photo-1485230946086-1d99d5297163?q=80&w=2574&auto=format&fit=crop",
                    desc: "Raw concrete meets soft silk. Finding beauty in the imperfections of the city."
                },
                {
                    title: "Ethereal",
                    sub: "Volume III",
                    img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2670&auto=format&fit=crop",
                    desc: "Floating fabrics that defy gravity. A dreamstate captured in cloth."
                }
            ].map((look, i) => (
                <div key={i} className="look-panel min-h-screen w-full relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img src={look.img} alt={look.title} className="w-full h-full object-cover opacity-60" />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    <div className="relative z-10 text-center max-w-2xl px-6">
                        <span className="text-xs uppercase tracking-[0.5em] mb-4 block opacity-80">{look.sub}</span>
                        <h2 className="text-6xl md:text-9xl font-serif italic mb-8 mix-blend-overlay">{look.title}</h2>
                        <p className="text-lg opacity-80 mb-12 leading-relaxed">{look.desc}</p>
                        <Link href="/demos/fashion/shop" className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest border border-white px-8 py-3 hover:bg-white hover:text-black transition-all">
                            Shop The Look <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="absolute bottom-10 left-10 text-xs font-mono opacity-50">
                        0{i + 1} / 03
                    </div>
                </div>
            ))}

        </div>
    );
}

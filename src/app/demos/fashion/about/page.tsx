"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FashionAbout() {
    useEffect(() => {
        gsap.from(".about-char", {
            y: 50,
            opacity: 0,
            stagger: 0.02,
            duration: 1,
            ease: "power2.out",
            delay: 0.2
        });
    }, []);

    return (
        <div className="min-h-screen pt-32 pb-20 container mx-auto px-6 max-w-4xl">
            {/* Header */}
            <div className="mb-20 text-center">
                <span className="text-xs uppercase tracking-[0.3em] text-[#AB9E8E] mb-6 block">Our Story</span>
                <h1 className="text-4xl md:text-6xl font-serif leading-tight">
                    {"We believe that luxury should whisper, not shout.".split(" ").map((word, i) => (
                        <span key={i} className="about-char inline-block mr-2 md:mr-4">{word}</span>
                    ))}
                </h1>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
                <div className="aspect-[4/5] bg-stone-200 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Atelier" />
                </div>
                <div className="space-y-6 text-lg leading-relaxed text-stone-600 font-serif">
                    <p>
                        Founded in 2024, Lumière was born from a desire to strip away the noise of modern fashion. We focus on the essential: the cut, the fabric, and the feeling.
                    </p>
                    <p>
                        Our atelier in Paris works with heritage mills across Italy and Japan to source fabrics that are as sustainable as they are beautiful. Every piece is constructed with the longevity of an heirloom in mind.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-lg leading-relaxed text-stone-600 font-serif order-2 md:order-1">
                    <p>
                        We reject the calendar of fast fashion. Our collections are released when they are ready, transcending seasons and trends.
                    </p>
                    <p>
                        This is slow fashion for the fast world. This is Lumière.
                    </p>
                </div>
                <div className="aspect-[4/5] bg-stone-200 overflow-hidden order-1 md:order-2">
                    <img src="https://images.unsplash.com/photo-1509319117193-518da7277289?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover" alt="Fabric" />
                </div>
            </div>

        </div>
    );
}

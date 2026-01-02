"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const brands = [
    "Vercel", "Stripe", "Next.js", "Linear", "Raycast", "Framermotion", "Shopify", "Prisma"
];

export default function TrustStrip() {
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const slider = carouselRef.current;
        if (!slider) return;

        // Clone element for infinite loop
        const content = slider.innerHTML;
        slider.innerHTML += content;

        gsap.to(slider, {
            xPercent: -50,
            duration: 20,
            ease: "linear",
            repeat: -1
        });
    }, []);

    return (
        <section className="py-8 border-y border-white/5 bg-black/50 backdrop-blur-sm relative z-20 overflow-hidden">
            <div className="flex gap-20 whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity duration-300" ref={carouselRef}>
                {brands.map((brand, i) => (
                    <span key={i} className="text-xl md:text-2xl font-bold tracking-tight text-white/40 uppercase">
                        {brand}
                    </span>
                ))}
            </div>
        </section>
    );
}

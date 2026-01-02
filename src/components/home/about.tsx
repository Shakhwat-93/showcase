"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        // Animate the words directly
        const words = textRef.current?.querySelectorAll(".word");

        if (words) {
            gsap.fromTo(words,
                { opacity: 0.1 },
                {
                    opacity: 1,
                    stagger: 0.1,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                        end: "bottom 80%",
                        scrub: true,
                    }
                }
            );
        }
    }, []);

    const text = "We believe that true luxury lies in the balance between innovation and heritage. Every piece is a testament to the future of artisanal craftsmanship, woven with digital precision and tailored for the modern avant-garde. Not just a brand, but a movement towards a new era of aesthetic expression.";

    return (
        <section ref={containerRef} className="min-h-[80vh] flex items-center justify-center bg-[#050505] text-white py-24">
            <div className="container mx-auto px-6 md:px-32">
                <span className="text-sm uppercase tracking-[0.2em] text-[#A1A1A1] mb-12 block">The Philosophy</span>

                <p ref={textRef} className="text-3xl md:text-5xl leading-[1.4] font-light text-[#ececec] flex flex-wrap gap-x-3">
                    {text.split(" ").map((word, i) => (
                        <span key={i} className="word inline-block opacity-10">
                            {word}
                        </span>
                    ))}
                </p>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { label: "Craftsmanship", value: "Italian Heritage" },
                        { label: "Materials", value: "Carbon & Silk" },
                        { label: "Edition", value: "Limited Series" }
                    ].map((stat, i) => (
                        <div key={i} className="border-l border-white/20 pl-6">
                            <h4 className="text-sm text-white/50 uppercase tracking-widest mb-2">{stat.label}</h4>
                            <p className="text-xl font-medium">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

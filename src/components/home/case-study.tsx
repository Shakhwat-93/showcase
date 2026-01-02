"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudy() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftColRef = useRef<HTMLDivElement>(null);
    const rightColRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Pin the left column (Image) while right column (Text) scrolls
            if (window.innerWidth > 768) {
                ScrollTrigger.create({
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    pin: leftColRef.current,
                    pinSpacing: false, // Right col will naturally scroll past
                });
            }

            // Reveal text elements on scroll
            const texts = rightColRef.current?.querySelectorAll(".reveal-text");
            texts?.forEach(qt => {
                gsap.from(qt, {
                    scrollTrigger: {
                        trigger: qt,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8
                });
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="min-h-[150vh] relative bg-zinc-950 flex flex-col md:flex-row">

            {/* Sticky Visual Side */}
            <div ref={leftColRef} className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 flex items-center justify-center bg-zinc-900 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558655146-d09347e0b7a9?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-60" />
                <div className="relative z-10 p-10">
                    <h2 className="text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-transparent opacity-20">
                        01
                    </h2>
                </div>
            </div>

            {/* Scrolling Context Side */}
            <div ref={rightColRef} className="w-full md:w-1/2 p-12 md:p-32 flex flex-col justify-center bg-black/50 backdrop-blur-md border-l border-white/5">

                <div className="space-y-32">
                    <div className="reveal-text">
                        <h4 className="text-zinc-500 font-mono mb-4">THE CHALLENGE</h4>
                        <h3 className="text-4xl font-bold text-white mb-6">Redefining Fintech Identity</h3>
                        <p className="text-zinc-400 leading-loose text-lg">
                            We were tasked to rebuild the core banking interface for a Fortune 500 client. The goal was simple: make numbers feel like art. We stripped away the complexity and focused on data visualization that breathes.
                        </p>
                    </div>

                    <div className="reveal-text">
                        <h4 className="text-zinc-500 font-mono mb-4">THE SOLUTION</h4>
                        <h3 className="text-4xl font-bold text-white mb-6">Velocity + Precision</h3>
                        <p className="text-zinc-400 leading-loose text-lg">
                            Leveraging WebGL for real-time data streams and React Server Components for instant hydration. The result is a dashboard that loads in under 300ms anywhere in the world.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <span className="bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm">Next.js 14</span>
                            <span className="bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm">WebGL</span>
                            <span className="bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm">Postgres</span>
                        </div>
                    </div>

                    <div className="reveal-text">
                        <h4 className="text-zinc-500 font-mono mb-4">THE IMPACT</h4>
                        <h3 className="text-4xl font-bold text-white mb-6">400% Conversion Uplift</h3>
                        <p className="text-zinc-400 leading-loose text-lg">
                            Post-launch analytics showed a massive spike in user retention. The seamless transitions and micro-interactions kept users engaged longer, reducing bounce rates by 65%.
                        </p>

                        <button className="mt-10 px-8 py-4 border border-white text-white hover:bg-white hover:text-black transition-all rounded-full font-bold">
                            View Full Case Study
                        </button>
                    </div>
                </div>

            </div>

        </section>
    );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Play } from "lucide-react";
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Text Split & Reveal
        const chars = textRef.current?.querySelectorAll(".char");

        if (chars && chars.length > 0) {
            tl.fromTo(chars,
                { y: 120, opacity: 0, rotateX: -90 },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    stagger: 0.02,
                    duration: 1.4,
                    ease: "power4.out"
                }
            );
        }

        tl.fromTo(subRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
            "-=0.8"
        )
            .fromTo(buttonsRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
                "-=0.6"
            );

        // Subtle Parallax on Background
        gsap.to(".hero-bg", {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

    }, []);

    const title = "SALES MACHINE";

    return (
        <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black selection:bg-white selection:text-black">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0 hero-bg pointer-events-none will-change-transform">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/50 via-black to-black" />
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-white/5 to-transparent opacity-30 blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-zinc-500/10 rounded-full blur-[120px]" />

                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />
            </div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center">

                {/* Badge */}
                <div className="mb-6 opacity-0 animate-[fade-in_1s_ease-out_0.5s_forwards]">
                    <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-widest text-white/70 backdrop-blur-md">
                        Not Just a Showpiece
                    </span>
                </div>

                {/* Main Title */}
                <h1 ref={textRef} className="text-[10vw] md:text-[11vw] leading-[0.85] font-black tracking-tighter text-white z-10 mix-blend-difference whitespace-nowrap">
                    {title.split("").map((char, i) => (
                        <span key={i} className="char inline-block origin-bottom">
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </h1>

                {/* Subtitle */}
                <p ref={subRef} className="mt-8 text-lg md:text-2xl text-zinc-300 max-w-3xl font-light leading-relaxed tracking-wide">
                    Great products don’t fail. Weak, slow, untrusted websites do.<br />
                    <span className="text-white font-medium">Nexova builds fast, clean websites that convert.</span>
                </p>

                {/* CTAs */}
                <div ref={buttonsRef} className="mt-12 flex flex-col md:flex-row gap-6 items-center">
                    <button className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-sm tracking-wide overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                        <span className="relative z-10 flex items-center gap-2">
                            GET A FREE CONSULTATION <ArrowRight size={16} />
                        </span>
                    </button>

                    <button className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group">
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                            <Play size={14} className="fill-current ml-1" />
                        </div>
                        <span className="text-sm font-medium tracking-wide">SEE HOW WE WORK</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

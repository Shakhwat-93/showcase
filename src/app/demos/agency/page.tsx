"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowDownLeft, Asterisk } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AgencyDemo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Text Reveal
            const tl = gsap.timeline();
            tl.from(".big-text", {
                y: 150,
                rotateZ: 8,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: "power4.out"
            });

            tl.from(".nav-el", {
                y: -20,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power2.out"
            }, "-=0.8");

            // Kinetic Scroll Effect for Text
            if (marqueeRef.current) {
                gsap.to(marqueeRef.current, {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 1,
                        onUpdate: (self) => {
                            const skew = self.getVelocity() / 300;
                            gsap.to(marqueeRef.current, { skewX: skew, duration: 0.1, ease: "none" });
                        }
                    },
                    x: "-20%", // Parallax movement
                    ease: "none"
                });
            }

            // Image Reveal
            gsap.from(".project-row", {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: ".project-section",
                    start: "top 80%",
                }
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-[#F0F0F0] text-black font-mono selection:bg-black selection:text-white pb-32 overflow-x-hidden">

            <header className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-start mix-blend-exclusion text-white">
                <Link href="/" className="nav-el bg-white text-black px-6 py-2 hover:scale-95 transition-transform inline-block font-bold uppercase tracking-wider">
                    ← Exit Demo
                </Link>
                <div className="nav-el text-right uppercase text-xs leading-loose font-bold tracking-widest hidden md:block">
                    Aether Creative<br />
                    Tokyo, Japan<br />
                    Est. 2024
                </div>
            </header>

            <main className="pt-32" ref={containerRef}>
                <div className="container mx-auto px-6 mb-32">
                    <div className="border-t border-black pt-4 mb-20">
                        <span className="text-xs uppercase font-bold tracking-widest">[ Manifesto ]</span>
                    </div>

                    <div className="max-w-7xl">
                        <h1 className="text-[10vw] leading-[0.8] font-black tracking-tighter uppercase mb-20 relative z-10 mix-blend-darken">
                            <div className="overflow-hidden"><div className="big-text">We Reject</div></div>
                            <div className="overflow-hidden"><div className="big-text text-neutral-400">The Boring.</div></div>
                            <div className="overflow-hidden"><div className="big-text">We Create</div></div>
                            <div className="overflow-hidden"><div className="big-text">Chaos.</div></div>
                        </h1>
                    </div>
                </div>

                {/* Kinetic Marquee */}
                <div className="py-20 border-y border-black mb-32 bg-black text-white overflow-hidden">
                    <div ref={marqueeRef} className="whitespace-nowrap flex gap-16 text-[8rem] font-black uppercase tracking-tighter leading-none select-none">
                        <span>Strategy</span>
                        <span className="text-transparent stroke-white" style={{ WebkitTextStroke: "2px white" }}>Design</span>
                        <span>Development</span>
                        <span className="text-transparent stroke-white" style={{ WebkitTextStroke: "2px white" }}>Motion</span>
                        <span>Strategy</span>
                        <span className="text-transparent stroke-white" style={{ WebkitTextStroke: "2px white" }}>Design</span>
                        <span>Development</span>
                    </div>
                </div>

                <div className="container mx-auto px-6 project-section">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                        <div className="project-row border-2 border-black p-12 hover:bg-black hover:text-white transition-colors group cursor-pointer h-[500px] flex flex-col justify-between relative transition-all duration-500 hover:-translate-y-4 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-[20px_20px_0px_0px_rgba(0,0,0,0.5)]">
                            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold group-hover:bg-white group-hover:text-black transition-colors rotate-12 group-hover:rotate-0">
                                01
                            </div>
                            <div>
                                <h3 className="text-5xl font-bold mb-6 tracking-tighter">Digital Brutalism</h3>
                                <p className="opacity-60 max-w-sm text-lg leading-relaxed">Stripping away the decoration to reveal the raw code underneath. Form follows function, always.</p>
                            </div>
                            <ArrowDownLeft className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={64} />
                        </div>

                        <div className="project-row relative pt-20 flex flex-col justify-center">
                            <Asterisk size={120} className="animate-spin-slow mb-10" />
                            <p className="text-3xl leading-snug font-bold max-w-xl">
                                Aether is a collective of <span className="underline decoration-wavy decoration-4 decoration-purple-500">design outlaws</span>. We build websites that don't just sit there—they scream.
                            </p>
                            <div className="mt-16">
                                <button className="flex items-center gap-6 text-2xl font-black uppercase border-b-4 border-black pb-2 hover:border-purple-500 hover:text-purple-600 transition-all group">
                                    Start Project <ArrowRight className="group-hover:translate-x-4 transition-transform" size={32} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </main>

            <footer className="fixed bottom-8 right-8 mix-blend-difference text-white text-xs font-bold uppercase tracking-widest z-50">
                Designed and Developed by Nexova
            </footer>

            <style jsx global>{`
                .animate-spin-slow {
                    animation: spin 10s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}

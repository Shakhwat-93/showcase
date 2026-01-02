"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        num: "01",
        title: "Discovery & Strategy",
        desc: "We dive deep into your brand DNA. Understanding the 'why' before we touch the 'how'."
    },
    {
        num: "02",
        title: "UX & Art Direction",
        desc: "Crafting a visual language that speaks to your audience. Wireframes meet heavy metal aesthetics."
    },
    {
        num: "03",
        title: "Creative Development",
        desc: "Clean code. Scalable architecture. Animations that feel organic, not robotic."
    },
    {
        num: "04",
        title: "Launch & Scale",
        desc: "Deployment is just the beginning. We ensure 100% uptime and SEO dominance from day one."
    }
];

export default function Process() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Draw the line down
            gsap.from(lineRef.current, {
                scaleY: 0,
                transformOrigin: "top",
                ease: "none",
                willChange: "transform",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top center",
                    end: "bottom center",
                    scrub: true
                }
            });

            // Reveal steps
            const stepEls = document.querySelectorAll(".process-step");
            stepEls.forEach((step) => {
                gsap.from(step, {
                    opacity: 0,
                    x: -50,
                    duration: 1,
                    scrollTrigger: {
                        trigger: step,
                        start: "top 80%",
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 bg-black relative overflow-hidden">

            {/* Gradient Background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 blur-[120px]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-20 text-center">
                    <h2 className="text-4xl md:text-6xl font-bold text-white">THE PROCESS</h2>
                    <p className="text-zinc-500 mt-4">From concept to code.</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform -translate-x-1/2">
                        <div ref={lineRef} className="w-full bg-gradient-to-b from-white to-transparent h-full origin-top" />
                    </div>

                    <div className="space-y-24">
                        {steps.map((step, i) => (
                            <div key={i} className={`process-step relative flex flex-col md:flex-row items-start ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                {/* Center Dot */}
                                <div className="absolute left-[20px] md:left-1/2 top-0 w-4 h-4 bg-black border-2 border-white rounded-full transform -translate-x-1/2 translate-y-2 z-20 shadow-[0_0_20px_rgba(255,255,255,0.5)]" />

                                <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-16">
                                    <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:bg-zinc-900 transition-colors">
                                        <div className="text-5xl font-black text-white/5 mb-4">{step.num}</div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-zinc-400">{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}

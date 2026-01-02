"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { XCircle, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".problem-item", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%"
                }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 bg-zinc-900 text-white relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-20 problem-item">
                    <span className="text-zinc-500 font-bold tracking-widest uppercase text-sm mb-4 block">The Core Problem</span>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">
                        Visitors come. They scroll. <br />
                        <span className="text-white/40">Then they leave without buying.</span>
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                        You already know the truth. Not because your product is bad. But because your website feels:
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {[
                        "Slow", "Messy", "Outdated", "Untrustworthy"
                    ].map((item, i) => (
                        <div key={i} className="problem-item bg-zinc-900 border border-white/5 p-6 rounded-2xl text-center group hover:bg-zinc-800 transition-colors duration-300">
                            <XCircle className="w-8 h-8 text-zinc-500 mx-auto mb-4 group-hover:text-white transition-colors" />
                            <span className="font-bold text-zinc-400 uppercase tracking-wide group-hover:text-white transition-colors">{item}</span>
                        </div>
                    ))}
                </div>

                <div className="bg-zinc-800/50 rounded-3xl p-8 md:p-12 text-center border border-white/5 problem-item">
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">
                        Ads don’t bring sales. Landing pages do. <br />
                        Design doesn’t sell. Trust does.
                    </h3>
                    <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                        We understand your business, your audience, and your goal — then build around that.
                        Our websites are designed to make customers think:
                    </p>
                    <div className="inline-flex items-center gap-3 bg-white border border-white px-8 py-4 rounded-full text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                        <CheckCircle size={20} className="text-black" /> "Yes, I can safely order from here."
                    </div>
                </div>
            </div>
        </section>
    );
}

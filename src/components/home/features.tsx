"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smartphone, Zap, Settings, Shield, Layout, TrendingUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-item", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%"
                }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const features = [
        { icon: Smartphone, title: "100% Mobile-Friendly", desc: "Seamless experience on any device." },
        { icon: Zap, title: "Ultra Fast Loading", desc: "Optimized for speed and SEO." },
        { icon: TrendingUp, title: "Conversion Optimized", desc: "Designed to turn visitors into leads." },
        { icon: Settings, title: "Domain & Hosting Setup", desc: "We handle the technical details." },
        { icon: Layout, title: "Premium Design", desc: "Brand-focused visual identity." },
        { icon: Shield, title: "Secure Technology", desc: "Safe, scalable, and modern stack." }
    ];

    return (
        <section ref={sectionRef} className="py-32 bg-zinc-950 text-white border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20 feature-item">
                    <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm mb-4 block">Why Nexova?</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">What You Get With Every Project</h2>
                    <p className="text-zinc-400 max-w-xl mx-auto">No unnecessary features. No heavy junk. Only what helps your business grow.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((item, i) => (
                        <div key={i} className="feature-item flex items-start gap-4 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                            <div className="w-12 h-12 rounded-lg bg-white/5 text-white flex items-center justify-center shrink-0">
                                <item.icon size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                <p className="text-sm text-zinc-400">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

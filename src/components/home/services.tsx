"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShoppingCart, MousePointerClick, Building2, User } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state
            gsap.set(".service-card", { y: 20, opacity: 0 });

            // Animate to final state
            gsap.to(".service-card", {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%", // Triggers when section top hits 85% down viewport
                }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const services = [
        {
            title: "E-Commerce Development",
            icon: ShoppingCart,
            features: ["Clean, premium UI", "Mobile-first shopping", "Simple checkout flow", "Fake-order prevention"],
            desc: "Built to convert visitors into buyers."
        },
        {
            title: "Landing Pages",
            icon: MousePointerClick,
            features: ["Scroll-based structure", "Clear CTA placement", "Sales-optimized", "Super fast loading"],
            desc: "Perfect for Facebook / Google ads."
        },
        {
            title: "Modern Business Website",
            icon: Building2,
            features: ["SEO-friendly structure", "Professional UI/UX", "Brand-focused layout", "Trust-building content"],
            desc: "Ideal for companies & service providers."
        },
        {
            title: "Personal / Portfolio",
            icon: User,
            features: ["Clean, modern presentation", "Personal brand focused", "Client-friendly layout", "Performance-optimized"],
            desc: "Stand out with confidence."
        }
    ];

    return (
        <section ref={sectionRef} className="py-32 bg-black text-white">
            <div className="container mx-auto px-6">
                <div className="mb-20">
                    <span className="text-zinc-500 font-bold tracking-widest uppercase text-sm mb-4 block">What We Do</span>
                    <h2 className="text-4xl md:text-5xl font-bold">Our Core Services</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 services-grid">
                    {services.map((service, i) => (
                        <div key={i} className="service-card group bg-zinc-900 border border-white/10 hover:border-white/20 p-10 rounded-3xl transition-all duration-500 hover:bg-zinc-800">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 text-white group-hover:scale-110 transition-transform duration-500">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <ul className="space-y-3 mb-8">
                                {service.features.map((feat, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-400 text-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-6 border-t border-white/5 text-sm font-medium text-white/60">
                                👉 {service.desc}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

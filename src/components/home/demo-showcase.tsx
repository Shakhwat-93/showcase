"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2, Zap, Layout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "AETHER Agency",
        category: "Premium Portfolio",
        link: "/demos/agency",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2600&auto=format&fit=crop",
        stack: ["Next.js", "GSAP", "React"],
        perf: "100"
    },
    {
        id: 2,
        title: "NOVA Financial",
        category: "Fintech Dashboard",
        link: "/demos/fintech",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
        stack: ["TypeScript", "D3.js", "Tailwind"],
        perf: "99"
    },
    {
        id: 3,
        title: "LUMIÈRE Mode",
        category: "Luxury E-Commerce",
        link: "/demos/fashion",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
        stack: ["Shopify", "WebGL", "Framer"],
        perf: "98"
    },
    {
        id: 4,
        title: "OISHII Dining",
        category: "Restaurant & Ordering",
        link: "/demos/restaurant",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2670&auto=format&fit=crop",
        stack: ["Next.js", "Framer Motion", "Stripe"],
        perf: "97"
    },
    {
        id: 5,
        title: "NEXUS SaaS",
        category: "Subscription Platform",
        link: "/demos/saas",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        stack: ["React", "Supabase", "Tailwind"],
        perf: "100"
    },
    {
        id: 6,
        title: "ESTATE Prime",
        category: "Real Estate Platform",
        link: "/demos/real-estate",
        image: "https://images.unsplash.com/photo-1600596542815-22b4899975d6?q=80&w=2675&auto=format&fit=crop",
        stack: ["Next.js", "Mapbox", "Prisma"],
        perf: "95"
    },
    {
        id: 7,
        title: "KINETIC 3D",
        category: "3D Product Showcase",
        link: "/demos/product-3d",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
        stack: ["Three.js", "WebGL", "GSAP"],
        perf: "92"
    },
    {
        id: 8,
        title: "ZENITH Blog",
        category: "Editorial Platform",
        link: "/demos/blog",
        image: "https://images.unsplash.com/photo-1499750310159-529801977349?q=80&w=2578&auto=format&fit=crop",
        stack: ["Next.js", "MDX", "Vercel"],
        perf: "100"
    }
];

export default function DemoShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const triggers = ScrollTrigger.getAll();

        const ctx = gsap.context(() => {
            // Header Animation
            gsap.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%",
                }
            });

            // Card Stagger
            const cards = document.querySelectorAll(".demo-card");
            gsap.from(cards, {
                y: 100,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Simple 3D Tilt Effect on Hover
    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            scale: 1.02,
            duration: 0.4,
            ease: "power1.out"
        });
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        gsap.to(e.currentTarget, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.5,
            ease: "power2.out"
        });
    };

    return (
        <section ref={containerRef} className="py-32 relative bg-black">
            <div className="container mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div ref={titleRef}>
                        <h4 className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-4">Selected Work</h4>
                        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                            DIGITAL <br /> <span className="text-white/30">CANVAS.</span>
                        </h2>
                    </div>
                    <div className="hidden md:block pb-2">
                        <button className="text-white border-b border-white/30 pb-1 hover:border-white transition-colors">
                            View All Projects
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, index) => (
                        <Link
                            href={project.link || "#"}
                            key={project.id}
                            className="demo-card group perspective-1000 block"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm relative aspect-[4/3] transform-style-3d shadow-2xl transition-all hover:shadow-white/5 hover:border-white/20">

                                {/* Image Placeholder using div/gradient for reliability in this demo environment if external images fail. 
                                    But trying to use the Image component for best practice. */}
                                <div className="absolute inset-0 bg-zinc-800 transition-transform duration-700 group-hover:scale-105">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end transform-style-3d translate-z-10">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-zinc-400 text-xs font-bold tracking-widest uppercase bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                                {project.category}
                                            </span>
                                            <div className="bg-white text-black w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
                                                <ArrowUpRight size={20} />
                                            </div>
                                        </div>

                                        <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>

                                        <div className="flex items-center gap-4 text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            <div className="flex gap-2">
                                                {project.stack.map(tech => (
                                                    <span key={tech} className="border-r border-white/20 pr-2 last:border-0 last:pr-0">{tech}</span>
                                                ))}
                                            </div>
                                            <div className="ml-auto flex items-center gap-1 text-white">
                                                <Zap size={14} fill="currentColor" />
                                                <span className="font-mono">{project.perf} Performance</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}

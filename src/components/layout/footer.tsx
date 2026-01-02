"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const footer = footerRef.current;

        gsap.fromTo(titleRef.current,
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: footer,
                    start: "top 80%",
                }
            }
        );
    }, []);

    return (
        <footer ref={footerRef} className="relative bg-[#0a0a0a] text-white pt-20 pb-10 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <div className="w-6 h-6 relative">
                                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
                                    <path d="M10 30L20 10L30 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M10 10L20 30L30 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="opacity-50" />
                                </svg>
                            </div>
                            NEXOVA
                        </h3>
                        <p className="text-white/50 text-sm mb-4">
                            Refining the digital landscape with premium web engineering and design.
                        </p>
                        <div className="text-sm text-white/60 space-y-1">
                            <p><span className="text-white/30 uppercase text-[10px] tracking-widest">CEO</span><br />Shakhwat Hossain Rasel</p>
                            <p className="pt-2"><span className="text-white/30 uppercase text-[10px] tracking-widest">Contact</span><br />+880 1540-400247</p>
                            <p>shakhwat.rasel989@gmail.com</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm text-white/50">
                            {["Work", "Services", "Agency", "Thinking"].map(item => (
                                <li key={item}><Link href="#" className="hover:text-white transition-colors">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Services</h4>
                        <ul className="space-y-4 text-sm text-white/50">
                            {["Web Design", "Development", "SEO Strategy", "Brand Identity"].map(item => (
                                <li key={item}><Link href="#" className="hover:text-white transition-colors">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Newsletter</h4>
                        <div className="relative border-b border-white/20 pb-2">
                            <input type="email" placeholder="Email Address" className="w-full bg-transparent outline-none text-white text-sm placeholder:text-white/30" />
                            <button className="absolute right-0 top-0 text-xs uppercase tracking-widest hover:text-white/70">Join</button>
                        </div>
                        <div className="flex gap-4 mt-8">
                            <a href="https://wa.me/8801540400247" target="_blank" className="text-white/50 hover:text-green-400 transition-colors text-sm">WhatsApp</a>
                            <a href="mailto:shakhwat.rasel989@gmail.com" className="text-white/50 hover:text-blue-400 transition-colors text-sm">Email</a>
                        </div>
                    </div>
                </div>

                {/* Big Title */}
                <div className="border-t border-white/10 pt-10">
                    <h1 ref={titleRef} className="text-[15vw] leading-none font-black tracking-tighter text-center opacity-0 mix-blend-overlay">
                        NEXOVA
                    </h1>
                    <div className="flex justify-between mt-10 text-xs text-white/30 uppercase tracking-widest flex-col md:flex-row gap-4 items-center">
                        <span>© 2026 Nexova Inc.</span>
                        <span>Designed & Developed by Nexova</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

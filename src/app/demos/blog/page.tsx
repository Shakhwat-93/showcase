"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, Clock, Share2, Mail, ArrowRight, Bookmark } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BlogDemo() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-text", {
                y: 50,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: "power2.out"
            });

            gsap.utils.toArray<HTMLElement>(".reveal-item").forEach(item => {
                gsap.from(item, {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%"
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const categories = ["Design", "Culture", "Technology", "Business", "Philosophy", "Architecture", "Future", "Psychology"];

    return (
        <div ref={containerRef} className="min-h-screen bg-[#FDFCF8] text-[#333] font-serif selection:bg-[#EAE0D5] selection:text-[#111]">

            {/* Header / Nav */}
            <nav className="fixed top-0 w-full bg-[#FDFCF8]/90 backdrop-blur-sm z-50 border-b border-[#Eae0d5]">
                <div className="container mx-auto px-6 h-16 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#888] hover:text-black transition-colors font-sans">
                        <ArrowLeft size={14} /> Back
                    </Link>
                    <div className="font-bold text-2xl tracking-tighter uppercase">Zenith.</div>
                    <button className="text-xs uppercase tracking-widest font-sans font-bold border border-[#333] px-4 py-2 hover:bg-[#333] hover:text-[#fff] transition-colors">Subscribe</button>
                </div>

                {/* Categories Bar */}
                <div className="border-t border-[#EAE0D5] overflow-x-auto no-scrollbar">
                    <div className="container mx-auto px-6 flex items-center h-12 gap-8 min-w-max">
                        {categories.map((cat, i) => (
                            <a key={i} href="#" className="text-xs uppercase tracking-widest text-[#666] hover:text-black transition-colors font-sans whitespace-nowrap">
                                {cat}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="container mx-auto px-6 pt-40 pb-20 text-center max-w-5xl">
                <span className="hero-text text-xs uppercase tracking-[0.3em] text-[#888] mb-8 block font-sans">The Journal Studio</span>
                <h1 className="hero-text text-6xl md:text-8xl lg:text-9xl font-thin tracking-tight mb-12 leading-[0.9]">
                    Design <span className="italic font-normal font-serif text-[#111]">Culture</span> <br />
                    & Technology
                </h1>
                <p className="hero-text text-lg md:text-xl text-[#555] max-w-2xl mx-auto leading-relaxed italic font-serif">
                    "We shape our tools and thereafter our tools shape us." <br />
                    <span className="text-sm not-italic mt-2 block opacity-60 font-sans uppercase tracking-widest">— Marshall McLuhan</span>
                </p>
            </header>

            <main className="container mx-auto px-6 pb-32">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Main Content Area */}
                    <div className="lg:col-span-8 space-y-24">

                        {/* Hero Post */}
                        <div className="reveal-item group cursor-pointer">
                            <div className="aspect-[16/9] overflow-hidden mb-8 relative">
                                <img src="https://images.unsplash.com/photo-1499750310159-529801977349?q=80&w=2578&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Main" />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2 shadow-sm font-sans">
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Editor's Pick</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#888] mb-4 font-sans border-b border-[#eee] pb-4">
                                <span>Minimalism</span>
                                <span className="w-1 h-1 bg-[#888] rounded-full"></span>
                                <span className="flex items-center gap-1"><Clock size={12} /> 5 Min Read</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-medium mb-6 group-hover:underline decoration-1 underline-offset-4 leading-tight">The Art of Negative Space in Digital Interfaces</h2>
                            <p className="text-xl text-[#666] leading-relaxed mb-6 font-serif">Exploring how emptiness creates value, focus, and elegance in modern web design frameworks. Why less is not just more, but essential.</p>
                            <Link href="#" className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all font-sans">Continue Reading <ArrowRight size={14} /></Link>
                        </div>

                        {/* Two Column Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#EAE0D5] pt-12">
                            {[
                                { title: "Typography as Voice", cat: "Design", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop" },
                                { title: "The Return of Analog", cat: "Culture", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop" },
                                { title: "Sustainable Future", cat: "Ecology", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2574&auto=format&fit=crop" },
                                { title: "Remote Workflows", cat: "Business", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2670&auto=format&fit=crop" }
                            ].map((post, i) => (
                                <div key={i} className="reveal-item group cursor-pointer">
                                    <div className="aspect-[4/3] overflow-hidden mb-6">
                                        <img src={post.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={post.title} />
                                    </div>
                                    <div className="flex justify-between items-center text-xs uppercase tracking-widest text-[#888] mb-3 font-sans">
                                        <span>{post.cat}</span>
                                        <span>Oct 24</span>
                                    </div>
                                    <h3 className="text-2xl font-medium mb-4 group-hover:underline decoration-1 underline-offset-4 leading-snug">{post.title}</h3>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4 space-y-16 lg:sticky lg:top-36 h-fit pl-0 lg:pl-12 border-l border-transparent lg:border-[#EAE0D5]">

                        {/* Newsletter Widget */}
                        <div className="bg-[#111] text-[#EAE0D5] p-8 text-center reveal-item">
                            <Mail className="mx-auto mb-4" size={24} />
                            <h3 className="text-2xl font-serif italic mb-2">The Sunday Dispatch</h3>
                            <p className="text-sm text-[#999] mb-6 leading-relaxed">
                                Curated insights on design and culture, delivered weekly. No spam, just substance.
                            </p>
                            <input type="email" placeholder="Your email address" className="w-full bg-[#333] border-none text-white text-sm p-3 mb-3 text-center outline-none focus:ring-1 focus:ring-white" />
                            <button className="w-full bg-[#EAE0D5] text-black uppercase text-xs font-bold tracking-widest py-3 hover:bg-white transition-colors">Join 42k+ Readers</button>
                        </div>

                        {/* Trending List */}
                        <div className="reveal-item">
                            <h4 className="text-xs font-bold uppercase tracking-widest border-b border-[#333] pb-4 mb-6 font-sans">Trending Now</h4>
                            <ul className="space-y-6">
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <li key={num} className="group cursor-pointer flex gap-4 items-start">
                                        <span className="text-2xl font-serif italic text-[#ddd] group-hover:text-[#333] transition-colors font-bold">0{num}</span>
                                        <div>
                                            <h5 className="text-lg font-medium leading-tight group-hover:underline decoration-1 underline-offset-2">Why minimalism is failing in 2026</h5>
                                            <span className="text-[10px] uppercase tracking-widest text-[#999] mt-2 block font-sans">Opinion • 8 min read</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Author Spotlight */}
                        <div className="reveal-item bg-white border border-[#EAE0D5] p-8">
                            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 font-sans text-center">Featured Author</h4>
                            <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-4 scale-100 grayscale hover:grayscale-0 transition-all">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Author" />
                            </div>
                            <div className="text-center">
                                <h5 className="font-serif italic text-xl mb-1">Elena Vance</h5>
                                <p className="text-xs uppercase tracking-widest text-[#888] mb-4 font-sans">Senior Editor</p>
                                <p className="text-sm text-[#666] leading-relaxed italic">
                                    "Design is intelligence made visible."
                                </p>
                            </div>
                        </div>

                    </aside>

                </div>

                {/* Big Quote Section */}
                <section className="py-32 border-t border-b border-[#EAE0D5] mt-24 text-center reveal-item">
                    <p className="text-4xl md:text-6xl font-serif italic max-w-4xl mx-auto leading-tight text-[#222]">
                        "Good design is obvious. Great design is transparent."
                    </p>
                    <div className="mt-8 text-sm uppercase tracking-widest font-sans font-bold">— Joe Sparano</div>
                </section>

                {/* Editorial Footer */}
                <footer className="pt-24 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-[#666]">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold uppercase tracking-tighter text-black mb-6">Zenith.</h2>
                        <p className="max-w-md leading-relaxed">
                            An independent digital publication dedicated to examining the intersection of technology, design, and human culture.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-black font-bold uppercase tracking-widest text-xs mb-6">Sections</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-black hover:underline">Design</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Culture</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Technology</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Business</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-black font-bold uppercase tracking-widest text-xs mb-6">Connect</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-black hover:underline">Instagram</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">Twitter</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-black hover:underline">RSS Feed</a></li>
                        </ul>
                    </div>
                    <div className="col-span-1 md:col-span-4 border-t border-[#EAE0D5] pt-8 mt-8 flex justify-between items-center text-xs uppercase tracking-widest">
                        <span>© 2026 Zenith Media</span>
                        <div className="flex gap-4">
                            <span>Designed and Developed by Nexova</span>
                            <span>Privacy</span>
                            <span>Terms</span>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}

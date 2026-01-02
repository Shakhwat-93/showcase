"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BadgeCheck, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        name: "Elena V.",
        role: "CTO, FintechGlobal",
        quote: "The technical execution is flawless. They didn't just build a website; they engineered a scalable digital platform that handles our massive traffic spikes with ease.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Marcus C.",
        role: "Founder, Artiscape",
        quote: "Design that actually converts. We saw a 40% increase in leads within the first week of launch. Their understanding of user psychology is impressive.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Sarah L.",
        role: "VP Marketing, SolaTech",
        quote: "A true partnership. They were proactive, transparent, and absolutely obsessive about the details. The best agency experience I've had in 10 years.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
    }
];

export default function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        // Auto-rotate
        const interval = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section ref={containerRef} className="relative py-32 overflow-hidden bg-zinc-950">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-blue-900/10 blur-[100px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-sm uppercase tracking-[0.2em] text-purple-400 block mb-4 font-bold">Client Success</span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">TRUSTED BY VANGUARDS</h2>
                </div>

                <div className="max-w-4xl mx-auto relative h-[450px]">
                    {testimonials.map((t, i) => (
                        <div
                            key={t.id}
                            className={`absolute inset-0 transition-all duration-1000 ease-out ${i === activeIndex ? 'opacity-100 translate-y-0 z-10 scale-100' : 'opacity-0 translate-y-10 z-0 scale-95'}`}
                        >
                            <div className="glass-panel p-12 rounded-3xl h-full flex flex-col items-center justify-center text-center backdrop-blur-xl border border-white/5 bg-white/5 shadow-2xl relative overflow-hidden">

                                {/* Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-20" />

                                <div className="w-20 h-20 rounded-full overflow-hidden mb-8 border-2 border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)] relative z-10">
                                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex gap-2 mb-6 text-yellow-400 relative z-10">
                                    <Sparkles size={20} />
                                </div>

                                <p className="text-2xl md:text-3xl font-light leading-relaxed mb-8 max-w-2xl text-white/90 relative z-10">
                                    "{t.quote}"
                                </p>

                                <div className="relative z-10">
                                    <h4 className="text-lg font-bold text-white flex items-center justify-center gap-2">
                                        {t.name} <BadgeCheck size={16} className="text-blue-400" />
                                    </h4>
                                    <span className="text-sm text-white/50 uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-4 mt-8">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`h-1.5 rounded-full transition-all duration-500 ${i === activeIndex ? 'w-12 bg-purple-500' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

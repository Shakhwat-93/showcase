"use client";

import MagneticButton from "@/components/ui/magnetic-button";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-20 flex justify-center px-6 bg-black">
            <div className="relative w-full max-w-5xl rounded-[3rem] overflow-hidden border border-white/10 group bg-black">

                {/* Spotlight/Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-black to-black opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-white/5 blur-[120px] rounded-full" />

                <div className="relative z-10 py-32 px-6 text-center flex flex-col items-center">

                    <div className="mb-8 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur text-xs tracking-wider uppercase text-white/50">
                        Limited Availability for Q4
                    </div>

                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 text-white drop-shadow-2xl">
                        <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">READY TO SCALE?</span>
                    </h2>

                    <p className="text-lg md:text-xl text-zinc-500 max-w-xl mb-12 font-medium leading-relaxed">
                        We build brands that define categories. Secure your production slot today.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 items-center">
                        <MagneticButton className="bg-white text-black hover:bg-zinc-200 border-none px-8 py-4 min-w-[200px] rounded-full">
                            <span className="text-black font-bold flex items-center justify-center gap-2 text-base">
                                Book Discovery Call <Calendar size={18} />
                            </span>
                        </MagneticButton>

                        <button className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white font-medium flex items-center gap-2 min-w-[200px] justify-center text-base">
                            View Case Studies <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

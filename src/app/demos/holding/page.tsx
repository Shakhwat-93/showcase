"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function HoldingDemo() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col font-mono relative overflow-hidden">

            {/* Background noise/grain if possible, else gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#333_0%,_#000_100%)] z-0" />

            <nav className="relative z-10 p-8">
                <Link href="/" className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors flex items-center gap-2">
                    <ArrowLeft size={16} /> Quit
                </Link>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-center relative z-10 text-center px-4">
                <div className="mb-8 w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-white animate-pulse" />
                </div>
                <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-6">
                    Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Legendary</span> <br />
                    Is Loading.
                </h1>
                <p className="text-white/40 max-w-md mx-auto mb-12">
                    We are crafting an experience that redefines digital interaction. Stay tuned for the unveiling.
                </p>

                <div className="flex gap-8 text-2xl md:text-4xl font-bold font-sans">
                    <div>
                        04 <span className="block text-[10px] text-white/30 uppercase tracking-widest font-mono mt-2">Days</span>
                    </div>
                    <div>:</div>
                    <div>
                        12 <span className="block text-[10px] text-white/30 uppercase tracking-widest font-mono mt-2">Hours</span>
                    </div>
                    <div>:</div>
                    <div>
                        45 <span className="block text-[10px] text-white/30 uppercase tracking-widest font-mono mt-2">Mins</span>
                    </div>
                </div>

                <form className="mt-16 flex border border-white/20 rounded-full p-1 max-w-md w-full focus-within:border-white transition-colors">
                    <input type="email" placeholder="Notify me" className="flex-1 bg-transparent px-6 py-3 outline-none text-white placeholder:text-white/30 text-sm" />
                    <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:scale-105 transition-transform">
                        Join
                    </button>
                </form>
            </main>

            <footer className="relative z-10 p-8 text-center text-xs text-white/20 uppercase tracking-widest flex flex-col gap-2">
                <span>© 2026 Stealth Mode Inc.</span>
                <span>Designed and Developed by Nexova</span>
            </footer>
        </div>
    );
}

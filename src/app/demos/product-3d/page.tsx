"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, Rotate3d, Layers } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";

export default function Product3DDemo() {
    const cardRef = useRef<HTMLDivElement>(null);

    // CSS 3D Tilt Logic
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        gsap.to(cardRef.current, {
            rotationX: rotateX,
            rotationY: rotateY,
            ease: "power1.out",
            duration: 0.5
        });

        // Parallax layers
        gsap.to(".layer-1", { x: (x - centerX) * 0.05, y: (y - centerY) * 0.05, duration: 0.5 });
        gsap.to(".layer-2", { x: (x - centerX) * 0.1, y: (y - centerY) * 0.1, duration: 0.5 });
        gsap.to(".layer-3", { x: (x - centerX) * 0.15, y: (y - centerY) * 0.15, duration: 0.5 });
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        gsap.to(cardRef.current, { rotationX: 0, rotationY: 0, ease: "elastic.out(1, 0.5)", duration: 1 });
        gsap.to([".layer-1", ".layer-2", ".layer-3"], { x: 0, y: 0, duration: 1 });
    };

    return (
        <div className="min-h-screen bg-[#e0e0e0] flex flex-col items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>

            <nav className="fixed top-0 left-0 p-8 w-full flex justify-between z-50">
                <Link href="/" className="flex items-center gap-2 text-black/50 hover:text-black transition-colors uppercase font-bold text-xs tracking-widest">
                    <ArrowLeft size={16} /> Exit
                </Link>
                <div className="text-black/30 font-bold uppercase tracking-widest">Kinetic Series</div>
            </nav>

            <div className="perspective-1000 w-full max-w-4xl flex items-center justify-center p-10">
                <div ref={cardRef} className="relative w-[300px] md:w-[600px] aspect-[4/5] md:aspect-video bg-black rounded-3xl shadow-2xl transform-style-3d group">

                    {/* Background Layer */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-3xl overflow-hidden transform-style-3d">
                        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1),transparent_70%)]" />
                        <div className="grid grid-cols-6 h-full w-full opacity-10">
                            {[...Array(24)].map((_, i) => <div key={i} className="border border-white/20" />)}
                        </div>
                    </div>

                    {/* Content Layer 1 (Text) */}
                    <div className="layer-1 absolute top-10 left-10 transform-style-3d translate-z-20">
                        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-white to-gray-500 tracking-tighter">
                            NEO <br /> KICKS
                        </h1>
                        <p className="text-white/60 uppercase tracking-widest mt-4">Limited Edition / 001</p>
                    </div>

                    {/* Content Layer 2 (Product Image) */}
                    <div className="layer-2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] transform-style-3d translate-z-40 pointer-events-none flex items-center justify-center">
                        {/* Using a high-res cutout shoe image */}
                        <img
                            src="https://png.pngtree.com/png-vector/20231230/ourmid/pngtree-white-sneakers-isolated-on-white-background-clipart-png-image_11400247.png"
                            className="w-[80%] drop-shadow-[0_50px_50px_rgba(0,0,0,0.5)] -rotate-12"
                            alt="Shoe Product"
                        />
                    </div>

                    {/* Content Layer 3 (Floating Elements) */}
                    <div className="layer-3 absolute bottom-10 right-10 transform-style-3d translate-z-60 flex gap-4">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/20">
                            <Rotate3d />
                        </div>
                        <div className="w-16 h-16 bg-[#00ff88]/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-[#00ff88] border border-[#00ff88]/50">
                            <Layers />
                        </div>
                    </div>

                </div>
            </div>

            <div className="fixed bottom-10 text-center text-black/40 text-xs uppercase tracking-wider animate-pulse flex flex-col gap-1">
                <span>Move cursor to interact • 3D Parallax Engine</span>
                <span className="text-[10px] opacity-70">Designed and Developed by Nexova</span>
            </div>
        </div>
    );
}

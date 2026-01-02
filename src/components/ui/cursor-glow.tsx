"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const glow = glowRef.current;
        if (!glow) return;

        let x = 0;
        let y = 0;
        let targetX = 0;
        let targetY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
        };

        const animate = () => {
            x += (targetX - x) * 0.1;
            y += (targetY - y) * 0.1;

            if (glow) {
                glow.style.transform = `translate(${x}px, ${y}px)`;
            }
            requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove);
        animate();

        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            ref={glowRef}
            className="fixed top-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none z-0 -translate-x-1/2 -translate-y-1/2 mix-blend-soft-light"
            style={{ willChange: "transform" }}
        />
    );
}

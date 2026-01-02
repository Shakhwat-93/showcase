"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    strength?: number; // How strong the magnetic pull is
}

export default function MagneticButton({
    children,
    className,
    strength = 30,
    ...props
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const button = buttonRef.current;
        const text = textRef.current;
        if (!button || !text) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);

            gsap.to(button, {
                x: x * 0.2,
                y: y * 0.2,
                rotate: x * 0.05,
                duration: 0.5,
                ease: "power3.out"
            });

            gsap.to(text, {
                x: x * 0.1,
                y: y * 0.1,
                duration: 0.5,
                ease: "power3.out"
            });
        };

        const handleMouseLeave = () => {
            gsap.to([button, text], {
                x: 0,
                y: 0,
                rotate: 0,
                duration: 0.8,
                ease: "elastic.out(1, 0.3)"
            });
        };

        button.addEventListener("mousemove", handleMouseMove);
        button.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            button.removeEventListener("mousemove", handleMouseMove);
            button.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <button
            ref={buttonRef}
            className={cn(
                "relative px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md overflow-hidden group transition-colors hover:border-white/40",
                className
            )}
            {...props}
        >
            <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span ref={textRef} className="relative z-10 block font-medium tracking-wide">
                {children}
            </span>
        </button>
    );
}

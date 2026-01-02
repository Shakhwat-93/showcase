"use client";

import Hero from "@/components/home/hero";
import Problem from "@/components/home/problem";
import Services from "@/components/home/services";
import DemoShowcase from "@/components/home/demo-showcase";
import Features from "@/components/home/features";
import Process from "@/components/home/process";
import Testimonials from "@/components/home/testimonials";
import CTA from "@/components/home/cta";
import Footer from "@/components/layout/footer";
import Lenis from "lenis";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 selection:text-white">
      <Hero />
      <Problem />
      <Services />
      <DemoShowcase />
      <Features />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

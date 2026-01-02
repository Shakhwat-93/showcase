"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Zap, Shield, BarChart, ArrowRight, Layers, Users, Globe, ChevronDown, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SaasDemo() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-el", {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(".feature-card", {
                y: 40,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".features-grid",
                    start: "top 80%"
                }
            });

            gsap.from(".pricing-card", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".pricing-section",
                    start: "top 75%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div ref={containerRef} className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">

            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium">
                        <ArrowLeft size={16} /> Exit Demo
                    </Link>
                    <div className="font-bold text-xl tracking-tight text-indigo-600 flex items-center gap-2">
                        <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center text-white">
                            <Layers size={14} />
                        </div>
                        NEXUS
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
                        <a href="#" className="hover:text-indigo-600">Features</a>
                        <a href="#" className="hover:text-indigo-600">Solutions</a>
                        <a href="#" className="hover:text-indigo-600">Pricing</a>
                        <a href="#" className="hover:text-indigo-600">Resources</a>
                    </div>
                    <div className="flex gap-4">
                        <button className="text-sm font-medium text-slate-600 hover:text-indigo-600">Log in</button>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            <header className="pt-32 pb-20 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-50 blur-[100px] rounded-full z-0 opacity-80" />
                <div className="container mx-auto px-6 text-center relative z-10">
                    <div className="hero-el inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-100">
                        <Zap size={12} fill="currentColor" /> New Version 2.0
                    </div>
                    <h1 className="hero-el text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
                        Scale your business <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">without the complexity.</span>
                    </h1>
                    <p className="hero-el text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        The all-in-one platform for modern startups. Manage payments, analytics, and customer relationships in one unified dashboard.
                    </p>
                    <div className="hero-el flex justify-center gap-4">
                        <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                            Start Free Trial <ArrowRight size={18} />
                        </button>
                        <button className="px-8 py-4 rounded-full font-bold text-slate-700 hover:bg-slate-100 transition-all">
                            View Documentation
                        </button>
                    </div>

                    {/* Dashboard Mockup */}
                    <div className="hero-el mt-20 max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative">
                        <div className="h-10 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-amber-400" />
                            <div className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <div className="p-8 grid grid-cols-3 gap-8">
                            <div className="col-span-2 space-y-4">
                                <div className="h-32 bg-indigo-50 rounded-xl" />
                                <div className="h-32 bg-slate-50 rounded-xl" />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-24 bg-slate-50 rounded-xl" />
                                    <div className="h-24 bg-slate-50 rounded-xl" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-20 bg-slate-50 rounded-xl" />
                                <div className="h-20 bg-slate-50 rounded-xl" />
                                <div className="h-60 bg-indigo-600/5 rounded-xl border border-indigo-100 p-4">
                                    <div className="w-8 h-8 rounded bg-indigo-100 mb-4" />
                                    <div className="h-2 w-20 bg-slate-200 rounded mb-2" />
                                    <div className="h-2 w-12 bg-slate-200 rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Integrations */}
            <section className="py-12 border-y border-slate-100 bg-slate-50/50">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-sm font-semibold text-slate-500 mb-8 uppercase tracking-wide">Trusted by modern teams at</p>
                    <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 mix-blend-multiply">
                        {/* Mock Logos - simple shapes for demo */}
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-8 w-24 bg-slate-400 rounded-md"></div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white relative">
                <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-sky-50 blur-[100px] rounded-full z-0 opacity-60" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">Features</div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Everything you need to <br /> run your business.</h2>
                        <p className="text-slate-600 text-lg">Nexus gives you the tools to create, organize, and manage your workflow with unprecedented ease.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 features-grid">
                        {[
                            { title: "Real-time Analytics", icon: BarChart, desc: "Monitor your key metrics with millisecond precision and custom reporting." },
                            { title: "Bank-grade Security", icon: Shield, desc: "Enterprise-level encryption (AES-256) for your peace of mind." },
                            { title: "Automated Workflows", icon: Zap, desc: "Save hours by automating repetitive tasks with our visual builder." },
                            { title: "Team Collaboration", icon: Users, desc: "Built-in chat, comments, and real-time multiplayer editing." },
                            { title: "Global Payments", icon: Globe, desc: "Accept payments in 135+ currencies with local payment methods." },
                            { title: "API First", icon: Layers, desc: "Extensive API documentation for custom integrations and builds." },
                        ].map((feature, i) => (
                            <div key={i} className="feature-card bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 group">
                                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="py-24 bg-slate-50 pricing-section">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Simple, transparent pricing</h2>
                        <p className="text-slate-600">No hidden fees. Cancel anytime.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            { name: "Starter", price: "$0", desc: "Perfect for hobbyists and side projects.", features: ["Up to 3 projects", "Basic analytics", "Community support"] },
                            { name: "Pro", price: "$29", desc: "For growing teams and serious businesses.", features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom domains"], popular: true },
                            { name: "Enterprise", price: "$99", desc: "Advanced security and control.", features: ["SSO & SAML", "Audit logs", "Dedicated success manager", "SLA guarantees"] }
                        ].map((plan, i) => (
                            <div key={i} className={`pricing-card relative bg-white p-8 rounded-2xl border ${plan.popular ? 'border-indigo-600 shadow-2xl scale-105 z-10' : 'border-slate-200 shadow-sm'} flex flex-col`}>
                                {plan.popular && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                        Most Popular
                                    </div>
                                )}
                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1 mb-4">
                                        <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                                        <span className="text-slate-500">/month</span>
                                    </div>
                                    <p className="text-sm text-slate-600">{plan.desc}</p>
                                </div>
                                <ul className="space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feat, j) => (
                                        <li key={j} className="flex items-start gap-3 text-sm text-slate-700">
                                            <Check size={16} className="text-indigo-600 mt-0.5 shrink-0" />
                                            {feat}
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                                    Choose {plan.name}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl font-bold mb-12 text-center">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {[
                            { q: "Can I cancel my subscription at any time?", a: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period." },
                            { q: "Is there a free trial available?", a: "Unless you're on the free tier, we offer a 14-day free trial for all paid plans. No credit card required." },
                            { q: "Do you offer discounts for non-profits?", a: "Yes, we offer a 50% discount for registered non-profit organizations. Contact sales to learn more." },
                            { q: "How secure is my data?", a: "We use bank-level AES-256 encryption and are SOC 2 Type II compliant. Your data is safe with us." }
                        ].map((item, i) => (
                            <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-slate-900">{item.q}</span>
                                    {openFaq === i ? <Minus size={20} className="text-indigo-600" /> : <Plus size={20} className="text-slate-400" />}
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                                        {item.a}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-slate-900 text-white text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to get started?</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg">Join thousands of companies already using Nexus to scale their operations.</p>
                    <div className="flex justify-center gap-4">
                        <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/50">
                            Create Free Account
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white py-12 border-t border-slate-200">
                <div className="container mx-auto px-6 text-center md:text-left">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="font-bold text-xl tracking-tight text-indigo-600 mb-4 flex items-center gap-2 justify-center md:justify-start">
                                <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center text-white">
                                    <Layers size={14} />
                                </div>
                                NEXUS
                            </div>
                            <p className="text-slate-500 text-sm">
                                Making business simple for everyone.
                            </p>
                        </div>
                        {[
                            { h: "Product", l: ["Features", "Pricing", "Integrations", "Changelog"] },
                            { h: "Company", l: ["About", "Blog", "Careers", "Contact"] },
                            { h: "Legal", l: ["Privacy", "Terms", "Security", "Status"] },
                        ].map((col, i) => (
                            <div key={i}>
                                <h4 className="font-bold text-slate-900 mb-4">{col.h}</h4>
                                <ul className="space-y-2 text-sm text-slate-500">
                                    {col.l.map((link, j) => (
                                        <li key={j}><a href="#" className="hover:text-indigo-600">{link}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <p>© 2026 Nexus Inc. All rights reserved.</p>
                            <span>Designed and Developed by Nexova</span>
                        </div>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <Globe size={16} />
                            <span>English (US)</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

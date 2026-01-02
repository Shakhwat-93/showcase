"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, TrendingUp, DollarSign, Activity, CreditCard, ChevronDown, CheckCircle, Bell, Search } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";

export default function FintechDemo() {
    const dashboardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered entry for cards
            gsap.from(".dash-card", {
                y: 30,
                opacity: 0,
                stagger: 0.05,
                duration: 1,
                ease: "power3.out",
                delay: 0.2
            });

            // Chart bars growing from bottom with elastic ease
            gsap.from(".chart-bar", {
                scaleY: 0,
                transformOrigin: "bottom",
                stagger: 0.02,
                duration: 1.2,
                ease: "elastic.out(1, 0.7)",
                delay: 0.6
            });

            // Sidebar elements sliding in
            gsap.from(".sidebar-item", {
                x: -20,
                opacity: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.1
            });

        }, dashboardRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30 overflow-hidden">

            {/* Background Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="relative z-10 flex h-screen" ref={dashboardRef}>

                {/* Sidebar */}
                <aside className="w-20 lg:w-64 border-r border-white/5 bg-black/40 backdrop-blur-xl flex flex-col p-6 hidden md:flex">
                    <div className="mb-10 flex items-center gap-3 sidebar-item">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                            <span className="font-bold text-white">N</span>
                        </div>
                        <span className="font-bold text-lg hidden lg:block tracking-tight text-white/90">NOVA<span className="text-indigo-500">.fi</span></span>
                    </div>

                    <nav className="space-y-1 flex-1">
                        {['Dashboard', 'Analytics', 'Transactions', 'Investments', 'Cards'].map((item, i) => (
                            <button key={item} className={`sidebar-item w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${i === 0 ? 'bg-white/5 text-white shadow-inner' : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5'}`}>
                                <div className={`w-5 h-5 rounded ${i === 0 ? 'bg-indigo-500' : 'bg-zinc-700 group-hover:bg-zinc-600'}`} />
                                <span className="hidden lg:block">{item}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="sidebar-item pt-6 border-t border-white/5">
                        <Link href="/" className="flex items-center gap-2 text-zinc-500 hover:text-red-400 transition-colors text-xs font-semibold uppercase tracking-wider">
                            <ArrowLeft size={14} /> <span>Exit Demo</span>
                        </Link>
                        <div className="mt-8 text-[10px] text-zinc-600 uppercase tracking-wider">
                            Designed and Developed by Nexova
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-10">

                    {/* Header */}
                    <header className="flex justify-between items-center mb-10">
                        <div>
                            <h1 className="text-2xl font-bold text-white/90">Dashboard</h1>
                            <p className="text-zinc-500 text-sm mt-1">Real-time financial insights.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                <input type="text" placeholder="Search assets..." className="hidden md:block pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all w-64 text-zinc-300 placeholder:text-zinc-600" />
                            </div>
                            <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors relative">
                                <Bell size={18} className="text-zinc-400" />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-black" />
                            </button>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[1px]">
                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-bold text-indigo-200">JP</div>
                            </div>
                        </div>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                        {[
                            { label: "Total Asset Value", val: "$124,592.00", change: "+12.5%", color: "text-white" },
                            { label: "Monthly Spend", val: "$8,450.20", change: "-2.4%", color: "text-zinc-400" },
                            { label: "Active Investments", val: "$84,234.00", change: "+5.2%", color: "text-indigo-400" },
                            { label: "Net Yield Analysis", val: "8.4%", change: "+0.8%", color: "text-blue-400" },
                        ].map((stat, i) => (
                            <div key={i} className="dash-card bg-[#0D0D12] border border-white/5 p-5 rounded-2xl hover:border-indigo-500/20 transition-all group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <div className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold mb-2 flex justify-between">
                                        {stat.label}
                                        <Activity size={12} className="opacity-50" />
                                    </div>
                                    <div className={`text-2xl font-medium tracking-tight mb-2 ${stat.color}`}>{stat.val}</div>

                                    <div className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full border ${stat.change.startsWith('+') ? 'bg-green-500/5 border-green-500/10 text-green-400' : 'bg-red-500/5 border-red-500/10 text-red-500'}`}>
                                        {stat.change} <span className="opacity-50 font-normal">vs last month</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts & Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        <div className="dash-card lg:col-span-2 bg-[#0D0D12] border border-white/5 p-6 rounded-3xl relative overflow-hidden flex flex-col min-h-[400px]">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-semibold text-white/90">Performance API</h3>
                                <div className="flex bg-black/50 p-1 rounded-lg">
                                    {['1D', '1W', '1M', '1Y', 'ALL'].map(t => (
                                        <button key={t} className={`text-[10px] px-3 py-1 rounded-md transition-all font-medium ${t === '1M' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex-1 flex items-end justify-between gap-1 mt-auto h-[250px] w-full">
                                {[35, 45, 40, 60, 50, 65, 40, 55, 70, 45, 60, 80, 75, 55, 65, 60, 80, 70, 50, 60, 75, 85, 60, 85, 95, 80, 60, 50, 40, 55, 65, 80, 85, 70, 75, 90, 100, 85, 70, 60, 55, 65, 70, 50, 60].map((h, i) => (
                                    <div key={i} className="chart-bar flex-1 bg-indigo-500/10 hover:bg-indigo-500 transition-all duration-300 rounded-t-sm relative group" style={{ height: `${h}%` }}>
                                        <div className="absolute top-0 w-full h-[2px] bg-indigo-500/50 group-hover:bg-cyan-400 shadow-[0_0_10px_rgba(99,102,241,1)]" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="dash-card bg-[#0D0D12] border border-white/5 p-6 rounded-3xl flex flex-col relative">
                            <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none" />
                            <h3 className="font-semibold text-white/90 mb-6 relative z-10">Ledger</h3>

                            <div className="space-y-4 relative z-10">
                                {[
                                    { name: "Stripe Connect", time: "2 min ago", amt: "+$2,400.00", icon: "S", bg: "bg-blue-500/10 text-blue-400" },
                                    { name: "AWS Infra", time: "1 hr ago", amt: "-$142.30", icon: "A", bg: "bg-orange-500/10 text-orange-400" },
                                    { name: "Figma Ent", time: "5 hrs ago", amt: "-$45.00", icon: "F", bg: "bg-purple-500/10 text-purple-400" },
                                    { name: "GitHub Copilot", time: "Yesterday", amt: "-$10.00", icon: "G", bg: "bg-zinc-100/10 text-white" },
                                ].map((tx, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${tx.bg}`}>
                                                {tx.icon}
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-zinc-200">{tx.name}</div>
                                                <div className="text-[10px] text-zinc-600">{tx.time}</div>
                                            </div>
                                        </div>
                                        <div className={`text-sm font-mono ${tx.amt.startsWith('+') ? 'text-green-400' : 'text-zinc-400'}`}>
                                            {tx.amt}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full mt-auto pt-6 border-t border-white/5 text-xs text-zinc-500 uppercase tracking-widest hover:text-white transition-colors">
                                View All Activity
                            </button>
                        </div>

                    </div>
                </main>
            </div >
        </div >
    );
}

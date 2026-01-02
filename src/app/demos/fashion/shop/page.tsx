"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Filter, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FashionShop() {
    useEffect(() => {
        gsap.from(".product-item", {
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".shop-grid",
                start: "top 80%"
            }
        });
    }, []);

    const products = [
        { name: "Silk Trench Coat", price: "$890", img: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=988&auto=format&fit=crop" },
        { name: "Velvet Blazer", price: "$1,200", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1083&auto=format&fit=crop" },
        { name: "Noir Evening Dress", price: "$650", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2546&auto=format&fit=crop" },
        { name: "Cashmere Knit", price: "$450", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=2597&auto=format&fit=crop" },
        { name: "Pleated Skirt", price: "$320", img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=2664&auto=format&fit=crop" },
        { name: "Leather Boots", price: "$580", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2600&auto=format&fit=crop" },
        { name: "Silk Scarf", price: "$120", img: "https://images.unsplash.com/photo-1606166325695-ca0518fa1c1f?q=80&w=2515&auto=format&fit=crop" },
        { name: "Handbag Mini", price: "$1,500", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2535&auto=format&fit=crop" },
        { name: "Wool Trousers", price: "$280", img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=2557&auto=format&fit=crop" },
    ];

    return (
        <div className="pt-32 pb-20 container mx-auto px-6">

            <header className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-serif italic mb-4">Ready to Wear</h1>
                <p className="text-sm text-stone-500 uppercase tracking-widest">{products.length} Products</p>
            </header>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Filters Sidebar */}
                <aside className="w-full md:w-64 space-y-8 sticky top-32 h-fit">
                    <div className="flex justify-between md:hidden border-b border-black pb-4 mb-8">
                        <span className="uppercase tracking-widest font-bold text-sm">Filters</span>
                        <Filter size={20} />
                    </div>

                    <div className="hidden md:block">
                        <div className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Category</h3>
                            <ul className="space-y-3 text-sm text-stone-600">
                                <li className="text-black font-bold">All Products</li>
                                <li className="hover:text-black cursor-pointer">Coats & Jackets</li>
                                <li className="hover:text-black cursor-pointer">Dresses</li>
                                <li className="hover:text-black cursor-pointer">Knitwear</li>
                                <li className="hover:text-black cursor-pointer">Accessories</li>
                            </ul>
                        </div>
                        <div className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Color</h3>
                            <div className="flex gap-2">
                                <div className="w-6 h-6 rounded-full bg-black border border-stone-200 cursor-pointer hover:scale-110 transition-transform" />
                                <div className="w-6 h-6 rounded-full bg-stone-200 border border-stone-200 cursor-pointer hover:scale-110 transition-transform" />
                                <div className="w-6 h-6 rounded-full bg-[#8B4513] border border-stone-200 cursor-pointer hover:scale-110 transition-transform" />
                                <div className="w-6 h-6 rounded-full bg-[#1A237E] border border-stone-200 cursor-pointer hover:scale-110 transition-transform" />
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 shop-grid">
                        {products.map((item, i) => (
                            <Link href="/demos/fashion/product" key={i} className="product-item group cursor-pointer block">
                                <div className="aspect-[3/4] overflow-hidden mb-4 bg-stone-100 relative">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <button className="absolute bottom-0 left-0 w-full py-3 bg-white text-black text-xs uppercase tracking-widest font-bold translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        Quick Add
                                    </button>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-sm font-bold uppercase tracking-wide group-hover:text-[#AB9E8E] transition-colors">{item.name}</h3>
                                        <div className="flex gap-1 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-black/20" />
                                            <div className="w-2 h-2 rounded-full bg-black/80" />
                                        </div>
                                    </div>
                                    <span className="font-serif italic">{item.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <button className="px-8 py-4 border border-black text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors">
                            Load More
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}

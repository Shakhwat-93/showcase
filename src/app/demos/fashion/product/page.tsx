"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Star, Truck, Shield, Ruler } from "lucide-react";

export default function FashionProduct() {
    const [selectedSize, setSelectedSize] = useState("M");
    const stickyRef = useRef<HTMLDivElement>(null);

    return (
        <div className="min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-6">

                {/* Breadcrumbs */}
                <div className="text-xs uppercase tracking-widest text-stone-500 mb-8">
                    <Link href="/demos/fashion" className="hover:text-black">Home</Link> /
                    <Link href="/demos/fashion/shop" className="hover:text-black"> Shop</Link> /
                    <span className="text-black ml-1">Silk Trench Coat</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">

                    {/* Gallery (Left) */}
                    <div className="space-y-4">
                        <div className="aspect-[3/4] bg-stone-100 overflow-hidden cursor-zoom-in group">
                            <img
                                src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=988&auto=format&fit=crop"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150 transform-origin-center"
                                alt="Main View"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[3/4] bg-stone-100 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1083&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 1" />
                            </div>
                            <div className="aspect-[3/4] bg-stone-100 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=987&auto=format&fit=crop" className="w-full h-full object-cover" alt="Detail 2" />
                            </div>
                        </div>
                    </div>

                    {/* Details (Right - Sticky) */}
                    <div className="lg:sticky lg:top-32 h-fit space-y-8" ref={stickyRef}>
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <h1 className="text-3xl md:text-4xl font-serif italic">Silk Trench Coat</h1>
                                <span className="text-xl font-bold">$890</span>
                            </div>
                            <p className="text-stone-500 text-sm">Ref. 5928-102</p>
                        </div>

                        <div className="flex items-center gap-1 text-yellow-500 text-xs">
                            <Star size={14} fill="currentColor" />
                            <Star size={14} fill="currentColor" />
                            <Star size={14} fill="currentColor" />
                            <Star size={14} fill="currentColor" />
                            <Star size={14} fill="currentColor" />
                            <span className="text-stone-400 ml-2">(24 Reviews)</span>
                        </div>

                        <p className="text-stone-600 leading-relaxed font-sans text-sm">
                            Crafted from 100% organic Italian silk, this trench coat features a relaxed silhouette with dropped shoulders and a belted waist. A timeless piece reimagined for the modern muse.
                        </p>

                        {/* Size Selector */}
                        <div>
                            <div className="flex justify-between mb-3 text-xs uppercase tracking-widest font-bold">
                                <span>Select Size</span>
                                <span className="underline cursor-pointer flex items-center gap-1 text-stone-500"><Ruler size={12} /> Size Guide</span>
                            </div>
                            <div className="grid grid-cols-5 gap-2">
                                {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-3 border text-sm transition-all ${selectedSize === size ? 'border-black bg-black text-white' : 'border-stone-200 hover:border-black'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <div className="pt-6 border-t border-stone-200">
                            <button className="w-full py-4 bg-[#121212] text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#AB9E8E] transition-colors mb-4">
                                Add to Bag
                            </button>
                            <p className="text-center text-xs text-stone-500 flex items-center justify-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> In stock, ready to ship
                            </p>
                        </div>

                        {/* Accordions */}
                        <div className="border-t border-stone-200 pt-6 space-y-4">
                            <div className="flex gap-4 items-start">
                                <Truck className="shrink-0 text-stone-400" size={20} />
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-wider mb-1">Free Shipping & Returns</h4>
                                    <p className="text-xs text-stone-500">Complimentary standard shipping on all orders. Returns accepted within 30 days.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <Shield className="shrink-0 text-stone-400" size={20} />
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-wider mb-1">Sustainability</h4>
                                    <p className="text-xs text-stone-500">Made with 100% recycled materials. Carbon neutral production process.</p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

                {/* Related Products */}
                <div className="mt-32">
                    <h3 className="text-2xl font-serif italic mb-8">Complete the Look</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { name: "Silk Scarf", price: "$120", img: "https://images.unsplash.com/photo-1606166325695-ca0518fa1c1f?q=80&w=2515&auto=format&fit=crop" },
                            { name: "Leather Boots", price: "$580", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2600&auto=format&fit=crop" },
                            { name: "Gold Earrings", price: "$240", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2670&auto=format&fit=crop" },
                            { name: "Handbag Mini", price: "$1,500", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2535&auto=format&fit=crop" },
                        ].map((item, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="aspect-[3/4] overflow-hidden mb-4 bg-stone-100">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <h4 className="text-xs uppercase font-bold tracking-wide">{item.name}</h4>
                                <p className="text-xs text-stone-500 font-serif italic">{item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

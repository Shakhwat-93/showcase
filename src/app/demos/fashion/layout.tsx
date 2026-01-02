"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, Search, X, ArrowRight, ArrowLeft } from "lucide-react";
import { gsap } from "gsap";

export default function FashionLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const cartRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    // Simple Cart State (Mock)
    const [cartItems, setCartItems] = useState([
        { id: 1, name: "Silk Trench Coat", price: "$890", img: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=988&auto=format&fit=crop", size: "M" },
    ]);

    useEffect(() => {
        if (isCartOpen) {
            gsap.to(cartRef.current, { x: "0%", duration: 0.5, ease: "power3.out" });
        } else {
            gsap.to(cartRef.current, { x: "100%", duration: 0.5, ease: "power3.in" });
        }
    }, [isCartOpen]);

    return (
        <div className="bg-[#F9F8F6] text-[#121212] font-serif selection:bg-[#AB9E8E] selection:text-white min-h-screen flex flex-col">

            {/* Navigation */}
            <nav className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${pathname === '/demos/fashion' ? 'text-white mix-blend-difference' : 'text-[#121212] bg-[#F9F8F6]/80 backdrop-blur-md'}`}>
                <div className="p-8 md:p-10 flex justify-between items-center">

                    {/* Left */}
                    <div className="flex items-center gap-8">
                        <Link href="/" className="nav-item flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity text-xs uppercase tracking-[0.2em] font-sans">
                            <ArrowLeft size={14} /> Exit
                        </Link>
                        <div className="hidden md:flex gap-6 text-xs uppercase tracking-widest font-sans">
                            <Link href="/demos/fashion/shop" className="hover:text-[#AB9E8E] transition-colors">Shop</Link>
                            <Link href="/demos/fashion/lookbook" className="hover:text-[#AB9E8E] transition-colors">Lookbook</Link>
                            <Link href="/demos/fashion/about" className="hover:text-[#AB9E8E] transition-colors">About</Link>
                        </div>
                    </div>

                    {/* Center Logo */}
                    <Link href="/demos/fashion" className="nav-item text-2xl md:text-3xl font-bold tracking-widest uppercase font-serif absolute left-1/2 -translate-x-1/2">
                        Lumière
                    </Link>

                    {/* Right Icons */}
                    <div className="flex gap-6 md:gap-8 items-center">
                        <Search className="nav-item cursor-pointer hover:opacity-70 transition-opacity" size={20} />
                        <div className="relative cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setIsCartOpen(true)}>
                            <ShoppingBag className="nav-item" size={20} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                            )}
                        </div>
                        <Menu className="nav-item md:hidden cursor-pointer hover:opacity-70 transition-opacity" size={20} onClick={() => setIsMenuOpen(!isMenuOpen)} />
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-[#121212] text-white py-20 px-6 font-sans">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div>
                        <h4 className="text-2xl font-serif mb-6 tracking-widest uppercase">Lumière</h4>
                        <p className="text-white/40 text-sm leading-relaxed">
                            Redefining luxury through minimal design and sustainable craftsmanship.
                        </p>
                    </div>
                    <div>
                        <h5 className="uppercase tracking-widest text-xs font-bold mb-6">Shop</h5>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">New Arrivals</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Ready to Wear</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Accessories</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Gift Cards</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="uppercase tracking-widest text-xs font-bold mb-6">Support</h5>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Size Guide</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="uppercase tracking-widest text-xs font-bold mb-6">Newsletter</h5>
                        <form className="flex border-b border-white/20 pb-2">
                            <input type="email" placeholder="Email Address" className="bg-transparent outline-none text-white w-full placeholder:text-white/20 text-sm" />
                            <button className="text-white uppercase text-xs font-bold hover:text-[#AB9E8E] transition-colors">Join</button>
                        </form>
                    </div>
                </div>
                <div className="container mx-auto mt-20 pt-8 border-t border-white/10 flex justify-between text-xs text-white/30 uppercase tracking-wider">
                    <span>© 2026 Lumière Mode</span>
                    <span>Designed and Developed by Nexova</span>
                </div>
            </footer>

            {/* Cart Drawer */}
            <div
                ref={cartRef}
                className="fixed top-0 right-0 w-full md:w-[450px] h-full bg-white z-[60] shadow-2xl transform translate-x-full"
            >
                <div className="h-full flex flex-col">
                    <div className="p-8 border-b border-stone-100 flex justify-between items-center">
                        <h2 className="text-xl font-serif italic">Your Bag ({cartItems.length})</h2>
                        <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform duration-300">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-6 mb-8">
                                <div className="w-24 h-32 bg-stone-100 overflow-hidden">
                                    <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="uppercase tracking-wide text-sm font-bold mb-1">{item.name}</h3>
                                        <p className="text-stone-500 text-xs uppercase tracking-widest mb-2">Size: {item.size}</p>
                                        <p className="font-serif italic">{item.price}</p>
                                    </div>
                                    <button className="text-xs uppercase underline text-stone-400 hover:text-black self-start">Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 border-t border-stone-100 bg-[#F9F8F6]">
                        <div className="flex justify-between mb-4 text-sm uppercase tracking-widest">
                            <span>Subtotal</span>
                            <span>$890.00</span>
                        </div>
                        <p className="text-xs text-stone-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
                        <button className="w-full py-4 bg-[#121212] text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#AB9E8E] transition-colors flex items-center justify-center gap-2">
                            Checkout <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Overlay */}
            {isCartOpen && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 transition-opacity" onClick={() => setIsCartOpen(false)} />
            )}

        </div>
    );
}

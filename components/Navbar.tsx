"use client";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
            <div className="flex items-center justify-between px-5 h-16">
                {/* Brand/Logo */}
                <div className="text-xl font-black tracking-tighter text-blue-600">
                    COURSE<span className="text-slate-800">NEXT</span>
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-4">
                    <Search size={22} className="text-slate-600" />
                    <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Slide Down */}
            {isOpen && (
                <div className="bg-white border-b absolute w-full left-0 p-6 flex flex-col gap-6 shadow-2xl animate-in fade-in slide-in-from-top-5">
                    <div className="flex flex-col gap-4 font-semibold text-lg">
                        <a href="#" className="hover:text-blue-600">All Courses</a>
                        <a href="#" className="hover:text-blue-600">Certificates</a>
                        <a href="#" className="hover:text-blue-600">Community</a>
                    </div>
                    <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold">
                        Sign In
                    </button>
                </div>
            )}
        </nav>
    );
}
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-10 mt-auto border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
                <div className="text-center md:text-left">
                    <span className="font-bold text-white text-lg">RealEstateHub</span>
                    <p className="text-slate-400 text-xs mt-1">
                        &copy; {new Date().getFullYear()} RealEstateHub Marketplace. All rights reserved.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
                    <Link to="/" className="hover:text-white transition-colors">
                        Home
                    </Link>
                    <Link to="/#about" className="hover:text-white transition-colors">
                        About
                    </Link>
                    <Link to="/properties" className="hover:text-white transition-colors">
                        Properties
                    </Link>
                    <Link to="/#services" className="hover:text-white transition-colors">
                        Services
                    </Link>
                    <Link to="/#faq" className="hover:text-white transition-colors">
                        FAQ
                    </Link>
                    <Link to="/#contact" className="hover:text-white transition-colors">
                        Contact
                    </Link>
                </div>
            </div>
        </footer>
    );
}

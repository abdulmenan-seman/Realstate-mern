import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const PUBLIC_NAV_LINKS = [
    { label: "Home", to: "/" },
    { label: "About", to: "/#about" },
    { label: "Properties", to: "/properties" },
    { label: "Services", to: "/#services" },
    { label: "FAQ", to: "/#faq" },
    { label: "Contact", to: "/#contact" },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
            <div className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 h-16">
                {/* Brand Logo */}
                <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 flex-shrink-0"
                >
                    <div className="w-9 h-9 rounded-lg bg-slate-800 text-white flex items-center justify-center shadow-sm">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 10.5L12 3l9 7.5M5 9.5V20a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V9.5"
                            />
                        </svg>
                    </div>
                    <h1 className="font-bold text-lg sm:text-2xl tracking-tight">
                        <span className="text-slate-500">Real</span>
                        <span className="text-slate-800">EstateHub</span>
                    </h1>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
                    {PUBLIC_NAV_LINKS.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className="text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Actions: Sign In & Mobile Toggle */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/signIn"
                        className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors text-xs sm:text-sm font-semibold"
                    >
                        Sign In
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Navigation */}
            {mobileMenuOpen && (
                <nav className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1">
                    {PUBLIC_NAV_LINKS.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
}

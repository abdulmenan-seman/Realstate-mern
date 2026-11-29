import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaHandshake, FaChartLine, FaArrowRight } from "react-icons/fa";

const PILLARS = [
    {
        icon: FaShieldAlt,
        title: "Moderated Quality",
        description:
            "Every property submission is reviewed by our administration team before going live, ensuring accurate details and authentic photos.",
    },
    {
        icon: FaHandshake,
        title: "Transparent Connections",
        description:
            "Customers communicate directly with verified property owners through structured inquiries and conflict-checked viewing appointments.",
    },
    {
        icon: FaChartLine,
        title: "Role-Tailored Experience",
        description:
            "Dedicated dashboards for Customers, Property Owners, and Administrators keep every workflow organized and secure.",
    },
];

export default function AboutSection() {
    return (
        <section id="about" className="py-16 sm:py-24 px-4 bg-white border-b border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-5">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            About RealEstateHub
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-4 tracking-tight">
                            Built for Trust, Speed, and Clarity in Real Estate
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            RealEstateHub bridges the gap between property seekers and owners with a modern,
                            moderated marketplace. Whether you are buying your first home, renting an apartment, or
                            managing a portfolio of listings, our platform keeps every step transparent.
                        </p>
                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                            <span>Learn more about our platform</span>
                            <FaArrowRight className="text-xs" />
                        </Link>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.title}
                                    className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-4">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-base mb-2">{pillar.title}</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

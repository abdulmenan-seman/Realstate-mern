import React from "react";
import {
    FaBuilding,
    FaCalendarCheck,
    FaComments,
    FaHeart,
    FaUserShield,
    FaClipboardCheck,
} from "react-icons/fa";

const SERVICES = [
    {
        icon: FaBuilding,
        title: "Property Listing & Hosting",
        description:
            "Owners can publish detailed listings with up to 8 high-resolution images, pricing, and property specifications.",
    },
    {
        icon: FaComments,
        title: "Direct Owner Inquiries",
        description:
            "Send questions directly to property owners and track responses in real time from your personal dashboard.",
    },
    {
        icon: FaCalendarCheck,
        title: "Viewing Tour Scheduling",
        description:
            "Request in-person property tours with built-in future-date validation and automatic conflict detection.",
    },
    {
        icon: FaHeart,
        title: "Saved Wishlists",
        description:
            "Bookmark your favorite properties to compare prices, locations, and availability at any time.",
    },
    {
        icon: FaClipboardCheck,
        title: "Admin Quality Moderation",
        description:
            "All new listings and major edits pass through an administrative review queue before appearing publicly.",
    },
    {
        icon: FaUserShield,
        title: "Safety & Listing Reports",
        description:
            "Report suspicious or inaccurate listings so moderators can investigate and keep the marketplace trustworthy.",
    },
];

export default function ServicesSection() {
    return (
        <section id="services" className="py-16 sm:py-24 px-4 bg-white border-b border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                        Our Services
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                        Everything You Need From Search to Closing
                    </h2>
                    <p className="text-slate-600 mt-3 text-sm sm:text-base">
                        Designed to streamline property discovery for customers and listing management for owners.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.map((service) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.title}
                                className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-md transition-all"
                            >
                                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-4">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

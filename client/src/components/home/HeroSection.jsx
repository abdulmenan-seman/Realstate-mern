import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaShieldAlt, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { bgImage } from "../../utils/propertyImages";

export default function HeroSection() {
    const navigate = useNavigate();
    const [listingType, setListingType] = useState("all");
    const [propertyType, setPropertyType] = useState("all");
    const [keyword, setKeyword] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (keyword.trim()) params.append("search", keyword.trim());
        if (listingType !== "all") params.append("listingType", listingType);
        if (propertyType !== "all") params.append("propertyType", propertyType);

        const query = params.toString();
        navigate(query ? `/properties?${query}` : "/properties");
    };

    return (
        <section
            className="relative py-24 sm:py-32 px-4 overflow-hidden bg-cover bg-center bg-no-repeat text-white"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Elegant overlay to replace the solid black background while maintaining high contrast */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-slate-900/50" />

            <div className="relative max-w-6xl mx-auto">
                <div className="text-center max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-blue-300 bg-blue-950/60 px-4 py-1.5 rounded-full border border-blue-700/50">
                        <FaShieldAlt className="text-blue-400" />
                        Verified Real Estate Marketplace
                    </span>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mt-6 mb-5 leading-tight">
                        Discover Your Next Home With{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                            Confidence
                        </span>
                    </h1>

                    <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                        Explore admin-verified apartments, houses, villas, and commercial spaces. Connect directly
                        with property owners, schedule viewing tours, and manage everything in one secure platform.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                        <Link
                            to="/properties"
                            className="inline-flex items-center gap-2 bg-white text-slate-900 font-semibold px-6 py-3 rounded-xl hover:bg-slate-100 transition-colors shadow-lg"
                        >
                            <span>Explore Properties</span>
                            <FaArrowRight className="text-xs" />
                        </Link>
                        <Link
                            to="/signUp"
                            className="inline-flex items-center gap-2 bg-slate-800/80 text-white font-semibold px-6 py-3 rounded-xl border border-slate-600 hover:bg-slate-700 transition-colors"
                        >
                            <span>List Your Property</span>
                        </Link>
                    </div>
                </div>

                {/* Quick Property Filter Card */}
                <form
                    onSubmit={handleSearch}
                    className="max-w-4xl mx-auto bg-white text-slate-800 p-3 sm:p-4 rounded-2xl shadow-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                    <div className="sm:col-span-5">
                        <label htmlFor="hero-keyword" className="sr-only">
                            Location or Keyword
                        </label>
                        <input
                            id="hero-keyword"
                            type="text"
                            placeholder="City, neighborhood, or title..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label htmlFor="hero-listing-type" className="sr-only">
                            Listing Type
                        </label>
                        <select
                            id="hero-listing-type"
                            value={listingType}
                            onChange={(e) => setListingType(e.target.value)}
                            className="w-full px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                        >
                            <option value="all">Buy & Rent</option>
                            <option value="sale">For Sale</option>
                            <option value="rent">For Rent</option>
                        </select>
                    </div>

                    <div className="sm:col-span-3">
                        <label htmlFor="hero-property-type" className="sr-only">
                            Property Type
                        </label>
                        <select
                            id="hero-property-type"
                            value={propertyType}
                            onChange={(e) => setPropertyType(e.target.value)}
                            className="w-full px-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                        >
                            <option value="all">All Property Types</option>
                            <option value="apartment">Apartment</option>
                            <option value="house">House</option>
                            <option value="villa">Villa</option>
                            <option value="commercial">Commercial</option>
                            <option value="land">Land</option>
                        </select>
                    </div>

                    <div className="sm:col-span-2">
                        <button
                            type="submit"
                            className="w-full h-full bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
                        >
                            <FaSearch />
                            <span>Search</span>
                        </button>
                    </div>
                </form>

                {/* Trust Highlights */}
                <div className="max-w-3xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs sm:text-sm text-slate-300">
                    <div className="flex items-center justify-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>100% Admin-Reviewed Listings</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Direct Owner Communication</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                        <span>Verified Viewing Appointments</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

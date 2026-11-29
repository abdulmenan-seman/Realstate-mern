import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import apiClient from "../../services/apiClient";
import PropertyCard from "../properties/PropertyCard";
import Loader from "../common/Loader";
import { localPropertyImages } from "../../utils/propertyImages";
import { DEMO_PROPERTIES } from "../../utils/demoProperties";

const CATEGORIES = [
    { label: "Apartments", value: "apartment", desc: "Modern urban flats & condos" },
    { label: "Houses", value: "house", desc: "Spacious family homes" },
    { label: "Villas", value: "villa", desc: "Luxury retreats & estates" },
    { label: "Commercial", value: "commercial", desc: "Offices & retail spaces" },
    { label: "Land", value: "land", desc: "Residential & development plots" },
];

export default function PropertiesSection() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setLoading(true);
                const res = await apiClient.get("/properties?limit=6&sort=newest");
                // Enrich backend properties if they don't have images uploaded yet
                if (res.success && Array.isArray(res.data) && res.data.length > 0) {
                    const enriched = res.data.map((item, idx) => {
                        if (!item.images || item.images.length === 0) {
                            return {
                                ...item,
                                images: [{ isCover: true, secureUrl: localPropertyImages[idx % localPropertyImages.length] }],
                            };
                        }
                        return item;
                    });
                    setProperties(enriched);
                } else {
                    setProperties(DEMO_PROPERTIES);
                }
            } catch (err) {
                console.error("Failed to load featured properties, using curated showcase:", err);
                setProperties(DEMO_PROPERTIES);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    return (
        <section id="properties" className="py-16 sm:py-24 px-4 bg-slate-50 border-b border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                            Featured Properties
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                            Latest Verified Listings
                        </h2>
                        <p className="text-slate-600 mt-2 text-sm sm:text-base">
                            Browse recently approved homes and commercial spaces available right now.
                        </p>
                    </div>

                    <Link
                        to="/properties"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 px-4 py-2.5 rounded-xl hover:bg-slate-100 transition-colors self-start sm:self-auto"
                    >
                        <span>View All Properties</span>
                        <FaArrowRight className="text-xs" />
                    </Link>
                </div>

                {/* Category Quick Links */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
                    {CATEGORIES.map((cat) => (
                        <Link
                            key={cat.value}
                            to={`/properties?propertyType=${cat.value}`}
                            className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-800 hover:shadow-sm transition-all"
                        >
                            <h3 className="font-bold text-slate-900 text-sm">{cat.label}</h3>
                            <p className="text-xs text-slate-500 mt-1">{cat.desc}</p>
                        </Link>
                    ))}
                </div>

                {/* Featured Grid */}
                {loading ? (
                    <div className="py-12">
                        <Loader />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((property, idx) => (
                            <PropertyCard key={property._id} property={property} imageIndex={idx} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

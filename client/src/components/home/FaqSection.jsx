import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const FAQS = [
    {
        question: "How do I list a property on RealEstateHub?",
        answer: "Click Sign Up, choose the Property Owner role, and create your account. Once signed in to your Owner Dashboard, you can add property details, upload up to 8 images, and submit your listing for admin review.",
    },
    {
        question: "Why do new property listings start in pending status?",
        answer: "To protect buyers and renters from spam or misleading information, our admin team reviews every new listing (and major edits) before it becomes visible in the public marketplace.",
    },
    {
        question: "How can I schedule a property viewing tour?",
        answer: "Create a Customer account, open any approved property listing, and click the request appointment option to choose your preferred date and time. The owner will accept or respond from their dashboard.",
    },
    {
        question: "Is there any fee to browse properties or send inquiries?",
        answer: "No. Browsing approved listings, saving favorites, sending inquiries, and requesting viewing appointments are completely free for customers.",
    },
    {
        question: "What should I do if I see a suspicious or inaccurate listing?",
        answer: "Signed-in users can submit a Property Report directly on the listing page. Our moderation team reviews all reports and can take down non-compliant listings.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleItem = (index) => {
        setOpenIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <section id="faq" className="py-16 sm:py-24 px-4 bg-slate-50 border-b border-slate-200 scroll-mt-16">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-bold uppercase tracking-widest text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                        FAQ
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-slate-600 mt-3 text-sm sm:text-base">
                        Quick answers about buying, renting, listing properties, and account security.
                    </p>
                </div>

                <div className="space-y-3">
                    {FAQS.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={item.question}
                                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleItem(index)}
                                    aria-expanded={isOpen}
                                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                                        {item.question}
                                    </span>
                                    <FaChevronDown
                                        className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                                            isOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                                        {item.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

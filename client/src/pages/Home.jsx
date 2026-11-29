import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import PropertiesSection from "../components/home/PropertiesSection";
import ServicesSection from "../components/home/ServicesSection";
import FaqSection from "../components/home/FaqSection";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const targetId = hash.replace("#", "");
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [hash]);

    return (
        <div className="flex flex-col">
            <HeroSection />
            <AboutSection />
            <PropertiesSection />
            <ServicesSection />
            <FaqSection />
            <ContactSection />
        </div>
    );
}

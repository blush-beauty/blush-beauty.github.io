import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExploreBeautyWorld from "./components/ExploreBeautyWorld";
import ServicesSection from "./components/ServicesSection";
import MiddleContactBanner from "./components/MiddleContactBanner";
import GallerySection from "./components/GallerySection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8F5] text-[#2C1D21]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ExploreBeautyWorld />
        <ServicesSection />
        <MiddleContactBanner />
        <GallerySection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

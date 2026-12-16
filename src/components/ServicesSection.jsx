import React, { useState } from "react";
import { SERVICES } from "../data/salonData";
import { OrnamentalDivider } from "./IndianMotifs";

const CATEGORIES = ["All", "Makeup", "Hair", "Skin", "Nails", "Care"];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F5ECE4]/80 border-y border-[#D4A359]/20 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-royal-crest uppercase tracking-[0.26em] text-[#D4A359] font-semibold">
            Signature Offerings
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#181012] mt-2">
            Our Salon Services
          </h2>
          <p className="text-sm sm:text-base text-[#6E585B] mt-3">
            Explore our complete range of hair, bridal, skin, and beauty care services designed for every occasion.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter salon services by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-all ${
                  isActive
                    ? "bg-[#181012] text-[#E8C482] border border-[#D4A359]/60 shadow-[0_8px_20px_-8px_rgba(24,16,18,0.5)]"
                    : "bg-white/95 text-[#6E585B] hover:text-[#181012] border border-[#D4A359]/30 hover:border-[#D4A359]/70"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Photo Cards Grid (Informational Only — No Booking Buttons) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-[#FBF6F1] rounded-2xl overflow-hidden border border-[#D4A359]/35 shadow-[0_12px_30px_-12px_rgba(24,16,18,0.12)] hover:shadow-[0_18px_38px_-14px_rgba(24,16,18,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F6E4E7]/40">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#181012]/85 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] font-medium text-[#E8C482] border border-[#D4A359]/40">
                  {service.category}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-serif-display text-2xl font-semibold text-[#181012] group-hover:text-[#B77B57] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#6E585B] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

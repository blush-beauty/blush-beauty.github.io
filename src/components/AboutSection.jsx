import React from "react";
import { ABOUT_INFO } from "../data/salonData";
import { LotusEmblem } from "./IndianMotifs";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#F7E4E8]/40 border-y border-[#B76E79]/15 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Arched Salon Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div
                className="absolute -inset-3 arch-frame border border-[#C69C53]/55 -translate-x-2 translate-y-2 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative arch-frame overflow-hidden border-4 border-white shadow-[0_20px_42px_-16px_rgba(110,38,61,0.22)] aspect-[4/5] bg-[#F8EFE9]">
                <img
                  src={ABOUT_INFO.image}
                  alt={ABOUT_INFO.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Story */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[#B76E79]">
              <LotusEmblem className="w-6 h-5" />
              <span className="text-[11px] uppercase tracking-[0.26em] font-medium">
                {ABOUT_INFO.eyebrow}
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4E1829] mt-2 leading-tight">
              {ABOUT_INFO.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#6C535A] leading-relaxed">
              {ABOUT_INFO.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_INFO.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-4 rounded-xl bg-[#FDF8F5] border border-[#B76E79]/20 shadow-sm"
                >
                  <h3 className="font-serif-display text-lg font-semibold text-[#6E263D]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#6C535A] mt-1.5 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

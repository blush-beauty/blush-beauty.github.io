import React from "react";
import { BEAUTY_HIGHLIGHTS } from "../data/salonData";
import { OrnamentalDivider } from "./IndianMotifs";

export default function ExploreBeautyWorld() {
  return (
    <section id="beauty-world" className="py-14 sm:py-20 bg-[#FDF8F5] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-royal-crest uppercase tracking-[0.26em] text-[#C69C53] font-semibold">
            Royal Story Highlights
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3F1020] mt-2">
            Explore Our Beauty World
          </h2>
          <p className="text-sm sm:text-base text-[#6C535A] mt-3">
            Tap through our signature beauty rituals—crafted to celebrate your natural glow for weddings, festivities, and everyday elegance.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Mobile: Horizontal IG Story Strip | Tablet & Desktop: 3-col / 6-col Grid */}
        <div className="mt-10 flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory no-scrollbar">
          {BEAUTY_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              href={item.targetSection}
              className="group shrink-0 w-28 sm:w-32 md:w-auto snap-center flex flex-col items-center text-center focus:outline-none"
            >
              <div className="p-[3px] rounded-full ig-story-ring shadow-[0_10px_24px_-10px_rgba(63,16,32,0.35)] group-hover:scale-105 transition-transform duration-300">
                <div className="p-[3px] rounded-full bg-[#FDF8F5]">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden bg-[#F8EFE9]">
                    <img
                      src={item.image}
                      alt={item.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
              <h3 className="font-serif-display text-base sm:text-lg font-semibold text-[#3F1020] mt-3 group-hover:text-[#B76E79] transition-colors">
                {item.label}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#6C535A] mt-0.5 leading-snug">
                {item.subtitle}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

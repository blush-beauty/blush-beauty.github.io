import React from "react";
import { Phone, MapPin, Sparkles, Grid3X3, Heart, User } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { LotusEmblem, MandalaCorner, InstagramIcon } from "./IndianMotifs";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden bg-gradient-to-b from-[#4A0820] via-[#880E4F] to-[#FFF9F5]"
    >
      {/* Royal Indian pattern & mandala corners */}
      <div className="absolute inset-0 indian-jali-bg opacity-35 pointer-events-none" />
      <MandalaCorner className="hidden md:block absolute top-16 left-0 w-44 h-44 text-[#E6CB93]/25 pointer-events-none" />
      <MandalaCorner className="hidden md:block absolute top-16 right-0 w-44 h-44 text-[#E6CB93]/25 rotate-90 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Royal Instagram Profile Card */}
        <div className="bg-[#FDF8F5]/98 rounded-3xl shadow-[0_26px_64px_-18px_rgba(44,12,24,0.55)] border border-[#C69C53]/45 overflow-hidden animate-fade-up">
          {/* Top Royal Gold & Maroon Ribbon */}
          <div className="bg-gradient-to-r from-[#3F1020] via-[#6E263D] to-[#3F1020] px-4 sm:px-8 py-2.5 flex items-center justify-between text-[#E6CB93] border-b border-[#C69C53]/40">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-royal-crest tracking-[0.2em] uppercase">
              <LotusEmblem className="w-5 h-4 text-[#E6CB93]" />
              <span>Royal Indian Beauty Parlour</span>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#F7E4E8] hover:text-[#E6CB93] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left / Main: Instagram-Style Profile Header + Contact & Address */}
              <div className="lg:col-span-7">
                {/* Profile Avatar + Handle Row (Instagram style) */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7 text-center sm:text-left">
                  {/* Royal Ringed Profile Picture */}
                  <div className="shrink-0 p-[3.5px] rounded-full ig-story-ring shadow-[0_12px_28px_-10px_rgba(110,38,61,0.45)]">
                    <div className="p-[3px] rounded-full bg-[#FDF8F5]">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-[#F8EFE9]">
                        <img
                          src="/images/hero-bridal.jpg"
                          alt="Blush Beauty Salon profile portrait"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Handle, Stats & Salon Name */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                      <span className="text-sm sm:text-base font-semibold text-[#4E1829] tracking-wide">
                        {SALON_INFO.instagramHandle}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7E4E8] border border-[#C69C53]/40 text-[10px] font-royal-crest uppercase tracking-[0.16em] text-[#6E263D]">
                        <Sparkles className="w-3 h-3 text-[#C69C53]" />
                        Official
                      </span>
                    </div>

                    <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.05em] text-[#3F1020] mt-2 leading-[1.08]">
                      {SALON_INFO.name}
                    </h1>

                    <p className="font-serif-display italic text-lg sm:text-xl text-[#B76E79] mt-1">
                      “{SALON_INFO.tagline}”
                    </p>

                    {/* Instagram Bio Lines */}
                    <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4E1829]/90 font-medium">
                      {SALON_INFO.instagramBioLines.map((line, i) => (
                        <span key={line} className="inline-flex items-center gap-2">
                          <span>{line}</span>
                          {i < SALON_INFO.instagramBioLines.length - 1 && (
                            <span className="text-[#C69C53]" aria-hidden="true">
                              ✦
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Welcome Message */}
                <p className="mt-5 text-sm sm:text-base text-[#6C535A] leading-relaxed text-center sm:text-left">
                  {SALON_INFO.welcomeMessage}
                </p>

                {/* Contact Details & Address Box directly on First Page */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8EFE9]/90 hover:bg-[#F7E4E8] border border-[#C69C53]/35 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#3F1020] text-[#E6CB93] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B76E79] font-semibold">
                        Call Now
                      </span>
                      <span className="block text-sm sm:text-base font-semibold text-[#3F1020] truncate">
                        {SALON_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8EFE9]/90 hover:bg-[#F7E4E8] border border-[#C69C53]/35 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#3F1020] text-[#E6CB93] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B76E79] font-semibold">
                        Salon Address • Directions
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-[#3F1020] leading-snug">
                        {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
                      </span>
                    </div>
                  </a>
                </div>

                {/* Primary Instagram & Explore Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#5B0E2D] via-[#AD1457] to-[#D81B60] hover:opacity-95 text-[#FFF9F5] text-xs uppercase tracking-[0.18em] font-semibold border border-[#F3D078]/70 shadow-[0_14px_30px_-10px_rgba(173,20,87,0.65)] transition-all"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#E6CB93]" />
                    <span>Follow Us on Instagram</span>
                  </a>

                  <a
                    href="#beauty-world"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F7E4E8]/70 text-[#4E1829] border border-[#C69C53]/50 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-[#C69C53]" />
                    <span>Explore Our Beauty World</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Royal Jharokha Arch Bridal Portrait */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-xs sm:max-w-sm">
                  <div
                    className="absolute -inset-2.5 arch-frame border border-[#C69C53]/55 pointer-events-none translate-x-1.5 translate-y-1.5"
                    aria-hidden="true"
                  />
                  <div className="relative arch-frame overflow-hidden bg-[#F8EFE9] shadow-[0_22px_48px_-16px_rgba(63,16,32,0.35)] border-4 border-white aspect-[4/5]">
                    <img
                      src="/images/hero-bridal.jpg"
                      alt="Radiant Indian bridal makeup and floral hairstyle showcase"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#3F1020]/85 via-[#3F1020]/30 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <p className="text-[10px] font-royal-crest uppercase tracking-[0.22em] text-[#E6CB93]">
                        Bridal • Hair • Skin
                      </p>
                      <p className="font-serif-display text-xl tracking-wide">
                        Royal Beauty Showcase
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instagram Profile Tab Strip */}
          <div className="border-t border-[#C69C53]/25 bg-[#F8EFE9]/70 px-3 sm:px-8 py-3 grid grid-cols-4 sm:flex sm:items-center sm:justify-center sm:gap-10 text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.18em] font-semibold text-[#4E1829]">
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B76E79] transition-colors"
            >
              <Grid3X3 className="w-3.5 h-3.5 text-[#C69C53] shrink-0" />
              <span>Gallery</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B76E79] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C69C53] shrink-0" />
              <span>Services</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B76E79] transition-colors"
            >
              <Heart className="w-3.5 h-3.5 text-[#C69C53] shrink-0" />
              <span>About</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B76E79] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-[#C69C53] shrink-0" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Phone, MapPin, Sparkles, Grid3X3, Heart, User } from "lucide-react";
import { SALON_INFO, TOP_SHOWCASE_IMAGES } from "../data/salonData";
import { LotusEmblem, MandalaCorner, InstagramIcon } from "./IndianMotifs";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-32 pb-10 sm:pb-16 overflow-hidden bg-gradient-to-b from-[#150E10] via-[#26181B] to-[#FBF6F1]"
    >
      {/* Subtle champagne-gold pattern & mandala corners */}
      <div className="absolute inset-0 indian-jali-bg opacity-35 pointer-events-none" />
      <MandalaCorner className="hidden md:block absolute top-16 left-0 w-44 h-44 text-[#E8C482]/20 pointer-events-none" />
      <MandalaCorner className="hidden md:block absolute top-16 right-0 w-44 h-44 text-[#E8C482]/20 rotate-90 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Luxury Salon Profile Card */}
        <div className="bg-[#FBF6F1]/98 rounded-3xl shadow-[0_26px_64px_-18px_rgba(12,6,8,0.65)] border border-[#D4A359]/45 overflow-hidden animate-fade-up">
          {/* Top Espresso & Champagne-Gold Ribbon */}
          <div className="bg-gradient-to-r from-[#181012] via-[#2A1B1F] to-[#181012] px-4 sm:px-8 py-2.5 flex items-center justify-between text-[#E8C482] border-b border-[#D4A359]/40">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-royal-crest tracking-[0.2em] uppercase">
              <LotusEmblem className="w-5 h-4 text-[#E8C482]" />
              <span>Beauty • Care • Confidence</span>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#F3D5DB] hover:text-[#E8C482] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left / Main: Brand Header + Contact & Address */}
              <div className="lg:col-span-7">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7 text-center sm:text-left">
                  {/* Large Rose-Gold Ringed Logo Avatar */}
                  <div className="shrink-0 p-[4px] rounded-full ig-story-ring shadow-[0_14px_34px_-10px_rgba(212,163,89,0.55)]">
                    <div className="p-[3px] rounded-full bg-[#FBF6F1]">
                      <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full overflow-hidden bg-[#181012]">
                        <img
                          src="/images/blush-logo.jpg"
                          alt="Blush Beauty Salon rose-gold emblem"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Handle, Badge & Salon Name (Logo Font & Golden) */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                      <span className="text-sm sm:text-base font-semibold text-[#24171A] tracking-wide">
                        {SALON_INFO.instagramHandle}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F6E4E7] border border-[#D4A359]/45 text-[10px] font-royal-crest uppercase tracking-[0.16em] text-[#24171A]">
                        <Sparkles className="w-3 h-3 text-[#D4A359]" />
                        Official
                      </span>
                    </div>

                    <h1 className="mt-2 leading-none" aria-label={SALON_INFO.name}>
                      <span className="block font-logo-script text-6xl sm:text-7xl lg:text-[5.25rem] text-gold-metallic drop-shadow-[0_2px_8px_rgba(180,122,42,0.22)] pr-2">
                        Blush
                      </span>
                      <span className="block font-royal-crest text-sm sm:text-base lg:text-lg tracking-[0.34em] uppercase text-gold-metallic font-semibold mt-1">
                        Beauty Salon
                      </span>
                    </h1>

                    <p className="font-serif-display italic text-lg sm:text-xl text-[#B77B57] mt-2">
                      “{SALON_INFO.tagline}”
                    </p>

                    {/* Bio Highlights */}
                    <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm text-[#24171A]/90 font-medium">
                      {SALON_INFO.instagramBioLines.map((line, i) => (
                        <span key={line} className="inline-flex items-center gap-2">
                          <span>{line}</span>
                          {i < SALON_INFO.instagramBioLines.length - 1 && (
                            <span className="text-[#D4A359]" aria-hidden="true">
                              ✦
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Welcome Message */}
                <p className="mt-5 text-sm sm:text-base text-[#6E585B] leading-relaxed text-center sm:text-left">
                  {SALON_INFO.welcomeMessage}
                </p>

                {/* Contact Details & Address */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5ECE4]/90 hover:bg-[#F6E4E7]/85 border border-[#D4A359]/40 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#181012] text-[#E8C482] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B77B57] font-semibold">
                        Call Now
                      </span>
                      <span className="block text-sm sm:text-base font-semibold text-[#181012] truncate">
                        {SALON_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5ECE4]/90 hover:bg-[#F6E4E7]/85 border border-[#D4A359]/40 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#181012] text-[#E8C482] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B77B57] font-semibold">
                        Salon Address • Directions
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-[#181012] leading-snug">
                        {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
                      </span>
                    </div>
                  </a>
                </div>

                {/* Primary Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#181012] via-[#2A1B1F] to-[#181012] hover:opacity-95 text-[#FBF6F1] text-xs uppercase tracking-[0.18em] font-semibold border border-[#D4A359]/75 shadow-[0_14px_30px_-10px_rgba(24,16,18,0.55)] transition-all"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#E8C482]" />
                    <span>Follow Us on Instagram</span>
                  </a>

                  <a
                    href="#beauty-world"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5ECE4] text-[#24171A] border border-[#D4A359]/55 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4A359]" />
                    <span>Explore Our Beauty World</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Glowing Blush Storefront Arch */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-xs sm:max-w-sm">
                  <div
                    className="absolute -inset-2.5 arch-frame border border-[#D4A359]/60 pointer-events-none translate-x-1.5 translate-y-1.5"
                    aria-hidden="true"
                  />
                  <div className="relative arch-frame overflow-hidden bg-[#181012] shadow-[0_22px_48px_-16px_rgba(24,16,18,0.45)] border-4 border-white aspect-[4/5]">
                    <img
                      src="/images/blush-storefront.jpg"
                      alt="Blush Beauty Salon glowing storefront exterior"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#150E10]/90 via-[#150E10]/35 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <p className="text-[10px] font-royal-crest uppercase tracking-[0.22em] text-[#E8C482]">
                        Hair • Skin • Makeup • Bridal
                      </p>
                      <p className="font-serif-display text-xl tracking-wide">
                        Blush Beauty Salon
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Salon Photo Showcase Strip */}
            <div className="mt-8 pt-6 border-t border-[#D4A359]/25">
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-[11px] font-royal-crest uppercase tracking-[0.22em] text-[#B77B57] font-semibold">
                  Inside Blush Beauty Salon
                </span>
                <a
                  href="#gallery"
                  className="text-xs font-medium text-[#24171A] hover:text-[#B77B57] transition-colors"
                >
                  View Full Gallery →
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {TOP_SHOWCASE_IMAGES.map((item) => (
                  <a
                    key={item.id}
                    href="#gallery"
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#181012] border border-[#D4A359]/35 shadow-sm hover:shadow-md transition-all"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#150E10]/90 via-[#150E10]/45 to-transparent text-white">
                      <p className="text-xs font-semibold leading-tight truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-[#E8C482] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Tab Strip */}
          <div className="border-t border-[#D4A359]/25 bg-[#F5ECE4]/80 px-3 sm:px-8 py-3 grid grid-cols-4 sm:flex sm:items-center sm:justify-center sm:gap-10 text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.18em] font-semibold text-[#24171A]">
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B77B57] transition-colors"
            >
              <Grid3X3 className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span>Gallery</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B77B57] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span>Services</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B77B57] transition-colors"
            >
              <Heart className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span>About</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1 sm:gap-1.5 py-1 hover:text-[#B77B57] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

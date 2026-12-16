import React from "react";
import { Phone, MapPin } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { InstagramIcon, LotusEmblem } from "./IndianMotifs";

export default function MiddleContactBanner() {
  return (
    <section
      aria-label="Quick Contact and Location"
      className="py-10 sm:py-12 bg-gradient-to-r from-[#4A0820] via-[#7A1038] to-[#4A0820] text-[#FFF9F5] border-y border-[#D4AF37]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#F3D078] text-[11px] font-royal-crest uppercase tracking-[0.22em]">
              <LotusEmblem className="w-5 h-4" />
              <span>Visit or Call Blush Beauty Salon</span>
            </div>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white mt-1">
              {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFF9F5] hover:bg-[#FDE8EE] text-[#4A0820] text-xs uppercase tracking-[0.16em] font-semibold shadow transition-all"
            >
              <Phone className="w-4 h-4 text-[#AD1457]" />
              <span>{SALON_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF9F5] border border-[#F3D078]/50 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
            >
              <MapPin className="w-4 h-4 text-[#F3D078]" />
              <span>Get Directions</span>
            </a>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#AD1457] to-[#D81B60] hover:opacity-95 text-white border border-[#F3D078]/50 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#F3D078]" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

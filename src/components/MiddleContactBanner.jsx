import React from "react";
import { Phone, MapPin } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { InstagramIcon, LotusEmblem } from "./IndianMotifs";

export default function MiddleContactBanner() {
  return (
    <section
      aria-label="Quick Contact and Location"
      className="py-10 sm:py-12 bg-gradient-to-r from-[#150E10] via-[#26181B] to-[#150E10] text-[#FBF6F1] border-y border-[#D4A359]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#E8C482] text-[11px] font-royal-crest uppercase tracking-[0.22em]">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FBF6F1] hover:bg-[#F6E4E7] text-[#181012] text-xs uppercase tracking-[0.16em] font-semibold shadow transition-all"
            >
              <Phone className="w-4 h-4 text-[#B77B57]" />
              <span>{SALON_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FBF6F1] border border-[#D4A359]/55 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
            >
              <MapPin className="w-4 h-4 text-[#E8C482]" />
              <span>Get Directions</span>
            </a>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#B77B57] to-[#D4A359] hover:opacity-95 text-[#181012] border border-[#E8C482]/70 text-xs uppercase tracking-[0.16em] font-semibold transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#181012]" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

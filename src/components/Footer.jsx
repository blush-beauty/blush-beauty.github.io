import React from "react";
import { Phone, MapPin } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { LotusEmblem, InstagramIcon } from "./IndianMotifs";

export default function Footer() {
  return (
    <footer className="bg-[#150E10] text-[#FBF6F1] pt-14 pb-8 border-t border-[#D4A359]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pb-10 border-b border-white/15 text-center md:text-left">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2.5">
              <LotusEmblem className="w-8 h-6 text-[#E8C482]" />
              <span className="font-serif-display text-2xl font-semibold tracking-[0.14em] text-[#E8C482]">
                {SALON_INFO.name}
              </span>
            </div>
            <p className="font-serif-display italic text-base text-[#F3D5DB] mt-2">
              “{SALON_INFO.tagline}”
            </p>
          </div>

          {/* Contact & Address */}
          <div className="space-y-2.5 text-sm text-[#FBF6F1]/85">
            <a
              href={SALON_INFO.phoneHref}
              className="flex items-center justify-center md:justify-start gap-2 hover:text-[#E8C482] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E8C482]" />
              <span>{SALON_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-center md:justify-start gap-2 hover:text-[#E8C482] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#E8C482] shrink-0 mt-0.5" />
              <span>
                {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
              </span>
            </a>
          </div>

          {/* Instagram Link */}
          <div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#D4A359]/45 text-xs uppercase tracking-[0.18em] font-medium text-[#E8C482] transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8C482]" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FDF8F5]/65">
          <p>
            © {SALON_INFO.copyrightYear} {SALON_INFO.name}. All rights reserved.
          </p>
          <p>Informational &amp; Promotional Showcase</p>
        </div>
      </div>
    </footer>
  );
}

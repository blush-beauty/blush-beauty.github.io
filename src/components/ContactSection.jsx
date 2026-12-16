import React from "react";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { OrnamentalDivider, InstagramIcon } from "./IndianMotifs";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FBF6F1] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-royal-crest uppercase tracking-[0.26em] text-[#D4A359] font-semibold">
            Visit & Connect
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#181012] mt-2">
            Find Us & Say Hello
          </h2>
          <p className="text-sm sm:text-base text-[#6E585B] mt-3">
            Reach out directly by phone, get directions to our parlour, or follow our latest beauty inspiration on Instagram.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Contact & Location Details Card (No forms, no booking) */}
        <div className="mt-10 bg-gradient-to-br from-[#F5ECE4] via-[#FBF6F1] to-[#F6E4E7]/65 rounded-3xl p-5 sm:p-10 border border-[#D4A359]/40 shadow-[0_18px_40px_-16px_rgba(24,16,18,0.16)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Call Now */}
            <a
              href={SALON_INFO.phoneHref}
              className="group bg-white/90 hover:bg-white rounded-2xl p-6 border border-[#B76E79]/20 hover:border-[#6E263D]/40 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#F7E4E8] text-[#6E263D] group-hover:bg-[#6E263D] group-hover:text-white flex items-center justify-center transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <span className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#B76E79] font-semibold">
                Call Now
              </span>
              <p className="font-serif-display text-xl sm:text-2xl font-semibold text-[#4E1829] mt-1">
                {SALON_INFO.phoneDisplay}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#6E263D] group-hover:underline">
                <span>Tap to Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Get Directions */}
            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/90 hover:bg-white rounded-2xl p-6 border border-[#B76E79]/20 hover:border-[#6E263D]/40 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#F7E4E8] text-[#6E263D] group-hover:bg-[#6E263D] group-hover:text-white flex items-center justify-center transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#B76E79] font-semibold">
                Get Directions
              </span>
              <p className="text-sm text-[#4E1829] font-medium mt-1.5 leading-relaxed">
                {SALON_INFO.addressLine1}
                <br />
                <span className="text-[#6C535A] font-normal">{SALON_INFO.addressLine2}</span>
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#6E263D] group-hover:underline">
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Instagram */}
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/90 hover:bg-white rounded-2xl p-6 border border-[#B76E79]/20 hover:border-[#6E263D]/40 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#F7E4E8] text-[#6E263D] group-hover:bg-gradient-to-tr group-hover:from-[#6E263D] group-hover:to-[#B76E79] group-hover:text-white flex items-center justify-center transition-all">
                <InstagramIcon className="w-6 h-6" />
              </div>
              <span className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#B76E79] font-semibold">
                Instagram
              </span>
              <p className="font-serif-display text-xl sm:text-2xl font-semibold text-[#4E1829] mt-1">
                {SALON_INFO.instagramHandle}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#6E263D] group-hover:underline">
                <span>Visit Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

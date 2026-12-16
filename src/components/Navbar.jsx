import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { InstagramIcon } from "./IndianMotifs";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Beauty World", href: "#beauty-world" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#181012]/95 backdrop-blur-md shadow-[0_8px_28px_-12px_rgba(0,0,0,0.6)] border-b border-[#D4A359]/35"
          : "bg-[#181012]/90 backdrop-blur-sm border-b border-[#D4A359]/25"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 sm:h-24 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-3.5 group focus:outline-none"
          aria-label={SALON_INFO.name}
        >
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#D4A359]/80 shadow-[0_0_18px_rgba(212,163,89,0.35)] shrink-0 bg-[#24171A] group-hover:scale-105 transition-transform">
            <img
              src="/images/blush-logo.jpg"
              alt="Blush Beauty Salon logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-logo-script text-3xl sm:text-4xl text-gold-luminous drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] pr-1">
              Blush
            </span>
            <span className="font-royal-crest text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#E8C482] font-semibold -mt-0.5">
              Beauty Salon
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs uppercase tracking-[0.16em] font-medium text-[#FBF6F1]/85 hover:text-[#E8C482] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D4A359] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Instagram Pill + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#26181B] hover:bg-[#342226] text-[#E8C482] text-xs font-medium tracking-wide border border-[#D4A359]/45 transition-all"
            aria-label="Follow Blush Beauty Salon on Instagram"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-[#E8C482]" />
            <span className="hidden sm:inline">{SALON_INFO.instagramHandle}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full text-[#E8C482] hover:bg-[#26181B] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#181012] border-t border-[#D4A359]/25 px-6 py-5 shadow-lg animate-fade-up">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm uppercase tracking-[0.16em] text-[#FBF6F1] hover:text-[#E8C482] border-b border-[#D4A359]/15 last:border-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

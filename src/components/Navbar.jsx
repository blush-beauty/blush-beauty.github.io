import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SALON_INFO } from "../data/salonData";
import { LotusEmblem, InstagramIcon } from "./IndianMotifs";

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
          ? "bg-[#FDF8F5]/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(63,16,32,0.22)] border-b border-[#C69C53]/35"
          : "bg-[#FDF8F5]/90 backdrop-blur-sm border-b border-[#C69C53]/20"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label={SALON_INFO.name}
        >
          <LotusEmblem className="w-8 h-6 text-[#6E263D] group-hover:text-[#B76E79] transition-colors" />
          <div className="flex flex-col leading-none">
            <span className="font-serif-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#4E1829]">
              BLUSH
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#B76E79] font-medium mt-0.5">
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
              className="whitespace-nowrap text-xs uppercase tracking-[0.16em] font-medium text-[#2C1D21]/80 hover:text-[#6E263D] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B76E79] hover:after:w-full after:transition-all after:duration-300"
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
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F7E4E8] hover:bg-[#ECCAD2] text-[#6E263D] text-xs font-medium tracking-wide border border-[#B76E79]/30 transition-all"
            aria-label="Follow Blush Beauty Salon on Instagram"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{SALON_INFO.instagramHandle}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full text-[#6E263D] hover:bg-[#F7E4E8] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FDF8F5] border-t border-[#B76E79]/20 px-6 py-5 shadow-lg animate-fade-up">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm uppercase tracking-[0.16em] text-[#2C1D21] hover:text-[#6E263D] border-b border-[#B76E79]/10 last:border-none"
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

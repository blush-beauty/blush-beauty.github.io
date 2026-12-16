import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS, SALON_INFO } from "../data/salonData";
import { OrnamentalDivider, InstagramIcon } from "./IndianMotifs";

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FDF8F5] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Instagram-Style Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7E4E8]/85 text-[#3F1020] text-[11px] font-royal-crest uppercase tracking-[0.2em] font-semibold border border-[#C69C53]/40">
            <InstagramIcon className="w-3.5 h-3.5 text-[#C69C53]" />
            <span>{SALON_INFO.instagramHandle}</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3F1020] mt-3">
            Beauty Gallery
          </h2>
          <p className="text-sm sm:text-base text-[#6C535A] mt-3">
            A visual moodboard of bridal elegance, floral hairstyles, luminous makeup, and soothing beauty rituals. Click any photo to view it up close.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Instagram-Inspired 3-Column Photo Grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F8EFE9] border border-[#B76E79]/20 shadow-[0_10px_24px_-12px_rgba(110,38,61,0.14)] focus:outline-none focus:ring-2 focus:ring-[#B76E79] text-left"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#4E1829]/80 via-[#4E1829]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 sm:p-5">
                <div className="flex justify-end">
                  <span className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
                <div className="text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F7E4E8]">
                    {item.category}
                  </span>
                  <p className="font-serif-display text-lg sm:text-xl font-medium leading-snug mt-0.5">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-[#6C535A]/80 italic">
          * Curated showcase visuals displayed for inspiration and ready to be replaced with Blush Beauty Salon’s own photography.
        </p>

        {/* Prominent Follow Us On Instagram Button */}
        <div className="mt-10 flex justify-center">
          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#5B0E2D] via-[#AD1457] to-[#D81B60] hover:opacity-95 text-white text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold border border-[#F3D078]/70 shadow-[0_16px_34px_-12px_rgba(173,20,87,0.65)] hover:-translate-y-0.5 transition-all"
          >
            <InstagramIcon className="w-5 h-5" />
            <span>FOLLOW US ON INSTAGRAM</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2C1D21]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-3xl w-full bg-[#FDF8F5] rounded-2xl overflow-hidden shadow-2xl border border-[#B76E79]/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#FDF8F5]/90 text-[#4E1829] hover:bg-[#F7E4E8] transition-colors shadow"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#F8EFE9] max-h-[72vh] flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] w-full object-contain"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={showPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#FDF8F5]/85 hover:bg-white text-[#4E1829] shadow transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#FDF8F5]/85 hover:bg-white text-[#4E1829] shadow transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FDF8F5]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B76E79] font-medium">
                  {activeItem.category}
                </span>
                <h3 className="font-serif-display text-2xl font-semibold text-[#4E1829]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6C535A] mt-1">
                  {activeItem.caption}
                </p>
              </div>
              <span className="text-xs text-[#6C535A] whitespace-nowrap">
                {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

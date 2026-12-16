import React from "react";

/**
 * Clean Instagram SVG icon (since Lucide v1+ removed brand icons).
 */
export function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Delicate Indian lotus emblem used in the brand header, section crests, and footer.
 */
export function LotusEmblem({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C27.5 15 26 23 32 33C38 23 36.5 15 32 6Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C22 30 16 23 15 14C22 17 28 23 32 33Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C42 30 48 23 49 14C42 17 36 23 32 33Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C20 34 11 31 7 24C14 24 23 27 32 33Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C44 34 53 31 57 24C50 24 41 27 32 33Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M16 40C23 37.5 41 37.5 48 40"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="43.5" r="1.8" fill="currentColor" />
    </svg>
  );
}

/**
 * Ornamental Indian floral & rose-gold divider between sections.
 */
export function OrnamentalDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C98A92]/70" />
      <LotusEmblem className="w-8 h-6 text-[#B76E79]" />
      <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C98A92]/70" />
    </div>
  );
}

/**
 * Subtle Indian jali/mandala corner filigree for cards or editorial frames.
 */
export function MandalaCorner({ className = "w-24 h-24" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="0" cy="0" r="72" stroke="currentColor" strokeWidth="1" />
      <circle cx="0" cy="0" r="48" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <path
        d="M14 0C14 14 28 28 48 28C28 28 14 42 14 56C14 42 0 28 0 14"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M68 0C68 24 44 48 20 68"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

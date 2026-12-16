/**
 * ============================================================================
 * BLUSH BEAUTY SALON — CENTRALIZED SALON DATA
 * ============================================================================
 * Edit this file to update the salon's contact number, address, Google Maps
 * link, services, or gallery images. No coding knowledge required!
 *
 * NOTE ON IMAGES:
 * Replace any `/images/...` file inside `public/images/` with your own salon
 * photographs, or change the `image` path below to point to your new files.
 * ============================================================================
 */

export const SALON_INFO = {
  name: "BLUSH BEAUTY SALON",
  shortName: "Blush",
  tagline: "Enhancing Your Beauty, Celebrating You.",
  welcomeMessage:
    "Step into a royal sanctuary of Indian grace and modern beauty artistry. From luminous bridal transformations to everyday hair and skin rituals, every detail is crafted to make you glow with confidence.",
  instagramHandle: "@blush.beauty.9",
  instagramUrl: "https://www.instagram.com/blush.beauty.9/",
  instagramBioLines: [
    "Your Beauty, Our Passion",
    "Hair • Skin • Makeup • Bridal",
    "Glow with confidence",
  ],
  // Editable Contact Details (synced with @blush.beauty.9):
  phoneDisplay: "+91 92388 16983", // <-- Replace with your actual salon phone number
  phoneHref: "tel:+919238816983", // <-- Keep format `tel:+91XXXXXXXXXX`
  addressLine1: "Near DB City, Sirol Road", // <-- Replace with your street/shop address
  addressLine2: "Gwalior, Madhya Pradesh", // <-- Replace with your city & state
  googleMapsUrl: "https://maps.google.com/?q=Near+DB+City+Sirol+Road+Gwalior", // <-- Replace with your exact Google Maps share link
  copyrightYear: "2026",
};

export const ABOUT_INFO = {
  eyebrow: "Our Sanctuary",
  title: "Where Timeless Indian Grace Meets Modern Beauty Artistry",
  paragraphs: [
    "At Blush Beauty Salon, we believe beauty is personal, celebratory, and deeply rooted in care. Designed as a warm, welcoming retreat for women, our parlour blends traditional Indian beauty sensibilities with contemporary hair, skin, and makeup techniques.",
    "Whether you are preparing for your wedding day, a festive celebration, or a quiet afternoon of self-care, our artists take time to understand your features, skin tone, and personal style—creating looks that feel effortlessly yours.",
  ],
  pillars: [
    {
      title: "Bridal & Festive Artistry",
      detail: "Soft, radiant, long-wear makeup tailored for Indian skin tones and celebrations.",
    },
    {
      title: "Curated Hair & Skin Rituals",
      detail: "Thoughtful treatments using gentle, nourishing formulations in a calm atmosphere.",
    },
    {
      title: "Warm, Personal Care",
      detail: "An intimate, hygienic, and welcoming space where every guest is celebrated.",
    },
  ],
  image: "/images/blush-interior-collage.jpg",
  imageAlt: "Blush Beauty Salon glowing storefront and warm luxury interior with arched mirrors",
};

/**
 * Instagram-style Story Highlights for "Explore Our Beauty World"
 */
export const BEAUTY_HIGHLIGHTS = [
  {
    id: "bridal-glow",
    label: "Bridal Glow",
    subtitle: "Timeless wedding looks",
    image: "/images/service-bridal-makeup.jpg",
    targetSection: "#services",
  },
  {
    id: "hair-artistry",
    label: "Hair Artistry",
    subtitle: "Cuts, colour & gajra updos",
    image: "/images/service-hair-styling.jpg",
    targetSection: "#services",
  },
  {
    id: "skin-rituals",
    label: "Skin Rituals",
    subtitle: "Facials & natural radiance",
    image: "/images/service-facial-skincare.jpg",
    targetSection: "#services",
  },
  {
    id: "spa-calm",
    label: "Hair Spa",
    subtitle: "Botanical nourishment",
    image: "/images/service-hair-spa.jpg",
    targetSection: "#services",
  },
  {
    id: "nail-studio",
    label: "Nails & Care",
    subtitle: "Manicure & pedicure",
    image: "/images/service-manicure-pedicure.jpg",
    targetSection: "#services",
  },
  {
    id: "insta-feed",
    label: "@blush.beauty.9",
    subtitle: "Inspiration gallery",
    image: "/images/service-party-makeup.jpg",
    targetSection: "#gallery",
  },
];

/**
 * All 10 Salon Service Categories (Informational Only — No Booking Buttons)
 */
export const SERVICES = [
  {
    id: "hair-styling",
    title: "Hair Styling",
    category: "Hair",
    description:
      "Intricate bridal updos adorned with fresh jasmine gajra, soft festive waves, sleek blowouts, and occasion-ready braids.",
    image: "/images/service-hair-styling.jpg",
  },
  {
    id: "hair-cutting",
    title: "Hair Cutting",
    category: "Hair",
    description:
      "Precision layers, face-framing silhouettes, classic trims, and effortless everyday cuts tailored to your hair texture.",
    image: "/images/service-hair-cutting.jpg",
  },
  {
    id: "hair-colouring",
    title: "Hair Colouring",
    category: "Hair",
    description:
      "Sun-kissed balayage, rich mocha and caramel ribbons, subtle global tints, and ammonia-gentle root touch-ups.",
    image: "/images/service-hair-colouring.jpg",
  },
  {
    id: "bridal-makeup",
    title: "Bridal Makeup",
    category: "Makeup",
    description:
      "Luminous, skin-first Indian bridal looks with rose-gold shimmer, timeless liner, and long-wear elegance for every ceremony.",
    image: "/images/service-bridal-makeup.jpg",
  },
  {
    id: "party-makeup",
    title: "Party Makeup",
    category: "Makeup",
    description:
      "Glamorous sangeet, reception, and festive makeup with soft-focus radiance, dewy blush, and bespoke eye artistry.",
    image: "/images/service-party-makeup.jpg",
  },
  {
    id: "facial-skincare",
    title: "Facial & Skin Care",
    category: "Skin",
    description:
      "Restorative glow facials, gentle de-tanning, rose-quartz sculpting rituals, and hydration therapies for luminous skin.",
    image: "/images/service-facial-skincare.jpg",
  },
  {
    id: "hair-spa",
    title: "Hair Spa",
    category: "Hair",
    description:
      "Deep-conditioning botanical oil infusions, soothing scalp massages, and steam rituals to revive dry, tired strands.",
    image: "/images/service-hair-spa.jpg",
  },
  {
    id: "waxing-threading",
    title: "Waxing & Threading",
    category: "Care",
    description:
      "Gentle, hygienic eyebrow shaping, upper-lip threading, and soothing aloe-infused waxing for silky-smooth skin.",
    image: "/images/service-waxing-threading.jpg",
  },
  {
    id: "manicure-pedicure",
    title: "Manicure & Pedicure",
    category: "Nails",
    description:
      "Warm rose-petal hand & foot soaks, cuticle care, exfoliation, and classic blush-pink or rose-gold nail finishes.",
    image: "/images/service-manicure-pedicure.jpg",
  },
  {
    id: "other-beauty-services",
    title: "Other Beauty Services",
    category: "Care",
    description:
      "Saree & dupatta draping, pre-bridal grooming packages, lash & brow care, and bespoke festive finishing touches.",
    image: "/images/service-other-beauty.jpg",
  },
];

/**
 * Instagram-Style Showcase Gallery (Replaceable Showcase Imagery)
 * Note: These curated beauty visuals serve as replaceable showcase placeholders
 * until the salon uploads its own client photography.
 */
export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Blush Beauty Salon Storefront",
    category: "Our Sanctuary",
    caption: "Welcome to Blush Beauty Salon — Beside Pitambara Dairy, Near Lotus Garden, Sirol Road, Gwalior.",
    image: "/images/blush-storefront.jpg",
  },
  {
    id: "gal-2",
    title: "Festive Braided Hair & Pearl Accents",
    category: "Hairstyles",
    caption: "Intricate braided hair styling with traditional pearl ear-chains at Blush Beauty Salon.",
    image: "/images/blush-bridal-hair.jpg",
  },
  {
    id: "gal-3",
    title: "Pearl-Studded Open Hair Waves",
    category: "Hairstyles",
    caption: "Soft, cascading waves adorned with delicate pearl pins for bridal and party occasions.",
    image: "/images/blush-pearl-hairdo.jpg",
  },
  {
    id: "gal-4",
    title: "Salon Exterior & Interior Studio",
    category: "Our Sanctuary",
    caption: "A glimpse inside our warm, arched-mirror beauty studio designed for comfort and care.",
    image: "/images/blush-interior-collage.jpg",
  },
  {
    id: "gal-5",
    title: "Official Service Price List",
    category: "Services & Packages",
    caption: "Explore our complete menu of facials, skin care, hair services, makeup, and pre-bridal packages.",
    image: "/images/blush-price-list.jpg",
  },
  {
    id: "gal-6",
    title: "Blush Beauty Service Catalogue",
    category: "Services & Packages",
    caption: "Thoughtfully curated beauty, hair, skin, makeup, and bridal experiences.",
    image: "/images/blush-catalogue.jpg",
  },
  {
    id: "gal-7",
    title: "Blush Beauty Brand Emblem",
    category: "Our Sanctuary",
    caption: "Beauty • Care • Confidence — our signature rose-gold emblem.",
    image: "/images/blush-logo.jpg",
  },
  {
    id: "gal-8",
    title: "Royal Rose-Gold Bridal Look",
    category: "Bridal Makeup",
    caption: "Luminous bridal glow with kundan accents and soft berry-rose lips.",
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "gal-9",
    title: "Rose-Quartz Glow Facial",
    category: "Beauty Rituals",
    caption: "Calming skincare ritual with botanical creams and rose petals.",
    image: "/images/service-facial-skincare.jpg",
  },
];

// Shared across the inner pages (About, Services, Work, Contact):
// the light page header, its contact hover panel, and the two footer copy variants.

export const innerNav = [
  { key: "home", label: "Home", href: "/" },
  { key: "about-us", label: "About", href: "/about-us" },
  { key: "services", label: "Services", href: "/services" },
  { key: "work", label: "Work", href: "/work" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export const contactInfo = {
  phone: "+256 753 330 288",
  addressLines: ["Plot 668 Kayondo Road,", "P.O. Box 19, Ntinda – Kampala"],
  email: "info@bricellimited.com",
};

export const contactPanelSocials = [
  { label: "Instagram", href: "https://www.instagram.com/bricellimited" },
  { label: "Facebook", href: "https://www.facebook.com/bricellimited" },
  { label: "Twitter", href: "https://twitter.com/bricellimited" },
];

export const contactPanelCopy = {
  contactsHeading: "Contacts",
  formHeading: "Get in touch",
  formNote: "Tell us what you need and we will reply within one working day.",
  formCta: "Send message",
  mapTitle: "Bricel office location",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=32.5820%2C0.3210%2C32.6520%2C0.3780&layer=mapnik&marker=0.3496%2C32.6170",
  mapLink: "https://www.openstreetmap.org/?mlat=0.3496&mlon=32.6170#map=14/0.3496/32.6170",
  mapCta: "Open in maps",
};

export const briefCta = { label: "Send us a brief", href: "/contact" };

export const footerSocials = [
  { label: "Twitter", href: "https://twitter.com/bricellimited" },
  { label: "Instagram", href: "https://www.instagram.com/bricellimited" },
  { label: "YouTube", href: "https://www.youtube.com/@bricellimited" },
];

export const footerVariants = {
  home: {
    strapline: "We communicate with purpose and partner with our clients for the long term",
    copyright: "Copyright © 2026 Bricel Enterprise Ltd. All Rights Reserved",
    location: "Ntinda, Kampala · Uganda",
  },
  inner: {
    strapline: "Brands that are simple, attractive and sell — promoted strategically, so they deliver value",
    copyright: "Copyright © 2026 Bricel Limited. All Rights Reserved",
    location: "Plot 668 Kayondo Road, P.O. Box 19, Ntinda · Kampala",
  },
};

export const getInTouch = "GET IN TOUCH";
export const email = "info@bricellimited.com";
export const phone = "+256 753 330 288";

export const picsum = (seed, width, height) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`;

export const unsplash = (photoId, width, height) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;

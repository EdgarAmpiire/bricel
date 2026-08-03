// Shared across the inner pages (About, Services, Work, Contact):
// the light page header, its contact hover panel, and the two footer copy variants.

export const innerNav = [
  { key: "home", label: "Home", href: "/" },
  { key: "about-us", label: "About", href: "/about-us" },
  { key: "services", label: "Services", href: "/services" },
  { key: "work", label: "Work", href: "/work" },
  { key: "team", label: "Team", href: "/team" },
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

export const footerCopy = {
  heading: "Let’s make something worth watching.",
  cta: { label: "Start a project", href: "/contact" },
};

export const footerCols = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about-us" },
      { label: "Our work", href: "/work" },
      { label: "Our team", href: "/team" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Strategic communication", href: "/services" },
      { label: "Photography & filming", href: "/services" },
      { label: "Branding & graphic design", href: "/services" },
      { label: "Digital marketing", href: "/services" },
      { label: "Web & printing", href: "/services" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/bricellimited" },
      { label: "Facebook", href: "https://www.facebook.com/bricellimited" },
      { label: "Twitter", href: "https://twitter.com/bricellimited" },
      { label: "YouTube", href: "https://www.youtube.com/@bricellimited" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/bricellimited" },
    ],
  },
];

export const footerFacts = [
  { label: "Email", value: "info@bricellimited.com", href: "mailto:info@bricellimited.com" },
  { label: "Phone", value: "+256 753 330 288", href: "tel:+256753330288" },
  {
    label: "Studio",
    value: "Plot 668 Kayondo Road, Ntinda — Kampala",
    href: "https://www.openstreetmap.org/?mlat=0.3496&mlon=32.6170#map=14/0.3496/32.6170",
  },
  { label: "Hours", value: "Mon – Fri, 8am – 5pm EAT", href: "/contact" },
];

export const footerBottom = {
  copyright: "© 2026 Bricel Limited",
  rights: "All rights reserved",
};

export const picsum = (seed, width, height) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`;

export const unsplash = (photoId, width, height) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;

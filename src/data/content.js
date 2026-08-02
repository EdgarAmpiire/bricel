// Static content for the Bricel homepage. Swap for a CMS later.
// Copy, ordering and seeds mirror the "Bricel Homepage Live.html" reference exactly.

export const nav = [
  { label: "Home", href: "/", active: true },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  { label: "Twitter", href: "https://twitter.com/bricellimited" },
  { label: "Instagram", href: "https://instagram.com/bricellimited" },
  { label: "YouTube", href: "https://youtube.com/@bricellimited" },
];

export const heroSlides = [
  { id: 1, seed: "bricel-field" },
  { id: 2, seed: "bricel-portrait" },
  { id: 3, seed: "bricel-print" },
  { id: 4, seed: "bricel-event" },
];

export const heroCopy = {
  marqueeWord: "creative studio",
  headline: "Helping Organizations and Businesses Communicate, Influence and Grow",
  subline: "We craft intelligent communication solutions for productivity",
};

const workGridItems = [
  ["Health programme documentary", "Film"],
  ["Annual report photography", "Photography"],
  ["Brand identity system", "Branding"],
  ["Community impact story", "Film"],
  ["Corporate portraits", "Photography"],
  ["Campaign print collateral", "Printing"],
  ["Launch event coverage", "Events"],
  ["Digital campaign assets", "Digital media"],
  ["Website & platform design", "Web"],
  ["Training documentation", "Training"],
  ["Advocacy publicity", "Advocacy"],
  ["Product & studio shoot", "Photography"],
];

export const workGrid = workGridItems.map(([title, tag], i) => ({
  id: i + 1,
  title,
  tag,
  seed: `bricel-w${i + 1}`,
  href: "/work",
}));

export const aboutStatement = {
  eyebrow: "About Bricel",
  text: [
    { bold: false, text: "Bricel Enterprise Ltd is a " },
    { bold: true, text: "media and communication" },
    { bold: false, text: " company dedicated to helping organizations, businesses, institutions and individuals communicate with " },
    { bold: true, text: "purpose and impact" },
    { bold: false, text: "." },
  ],
  cta: { label: "More about company", href: "/about-us" },
};

export const featuredProjects = [
  { id: 1, seed: "bricel-f1", tag: "Photography & Filming", title: "Health programme documentary", href: "/work/health-programme-documentary" },
  { id: 2, seed: "bricel-f2", tag: "Strategic Communication", title: "Annual report & impact story", href: "/work/annual-report-impact-story" },
  { id: 3, seed: "bricel-f3", tag: "Branding & Graphic Design", title: "Brand identity system", href: "/work/brand-identity-system" },
  { id: 4, seed: "bricel-f4", tag: "Printing & Advertising", title: "Launch campaign & print", href: "/work/launch-campaign-print" },
];

export const servicesEyebrow = "What we offer";
export const servicesHeading = "Why Our Studio";
export const servicesCta = { label: "View all services", href: "/services" };

export const services = [
  {
    number: "001",
    title: "Strategic Communication",
    description: "Align your communication efforts to strengthen stakeholder engagement and achieve your organizational goals.",
    seed: "bricel-s1",
    href: "/services/strategic-communication",
  },
  {
    number: "002",
    title: "Photography & Filming",
    description: "Capture authentic stories and create compelling visual content that resonates with audiences and showcases your impact.",
    seed: "bricel-s2",
    href: "/services/photography-filming",
  },
  {
    number: "003",
    title: "Branding & Graphic Design",
    description: "Build a distinctive and professional identity that makes your organization stand out and builds trust and credibility.",
    seed: "bricel-s3",
    href: "/services/branding-graphic-design",
  },
  {
    number: "004",
    title: "Digital Marketing / Media",
    description: "Grow your online presence and connect with the people who matter most to your business.",
    seed: "bricel-s4",
    href: "/services/digital-marketing-media",
  },
  {
    number: "005",
    title: "Web Design & Development",
    description: "Create user-friendly websites that communicate clearly and convert visitors into customers.",
    seed: "bricel-s5",
    href: "/services/web-design-development",
  },
  {
    number: "006",
    title: "Printing & Advertising",
    description: "Bring your brand to life with high-quality print materials and creative advertising solutions.",
    seed: "bricel-s6",
    href: "/services/printing-advertising",
  },
];

const capChipsBase = [
  ["Strategic Communication", "strategic-communication"],
  ["Photography", "photography-filming"],
  ["Filming", "photography-filming"],
  ["Branding", "branding-graphic-design"],
  ["Graphic Design", "branding-graphic-design"],
  ["Digital Media", "digital-marketing-media"],
];

const capChipsAltBase = [
  ["Web Design", "web-design-development"],
  ["Development", "web-design-development"],
  ["Printing", "printing-advertising"],
  ["Advertising", "printing-advertising"],
  ["Advocacy & Publicity", "strategic-communication"],
  ["Training", "training"],
  ["Consulting", "consulting"],
];

export const servicesChipsRowOne = Array.from({ length: 4 })
  .flatMap(() => capChipsBase)
  .map(([label, slug]) => ({ label, href: `/services/${slug}` }));

export const servicesChipsRowTwo = Array.from({ length: 4 })
  .flatMap(() => capChipsAltBase)
  .map(([label, slug]) => ({ label, href: `/services/${slug}` }));

export const whyChooseUs = {
  eyebrow: "Why choose us",
  heading: "Our Difference",
  cta: { label: "More about us", href: "/about-us" },
  cards: [
    {
      title: "We Focus on Results",
      body: "We don't simply produce content; we create communication solutions that help organizations build trust, inspire action, and achieve their goals.",
    },
    {
      title: "We Understand Development and Business",
      body: "Our experience working with NGOs, businesses, institutions, and entrepreneurs enables us to create content that speaks to diverse audiences.",
    },
    {
      title: "We Tell Stories That Matter",
      body: "From documenting community transformation to building corporate brands, we believe every story deserves to be told with excellence.",
    },
    {
      title: "We Partner for Long-Term Success",
      body: "We work closely with our clients, becoming trusted partners committed to helping them grow and succeed.",
    },
  ],
  readMore: { label: "Read more", href: "/about-us" },
};

export const testimonialsEyebrow = "What people say";

export const testimonials = [
  {
    quote: "We have worked with Bricel, they know their craft.",
    author: "Veronica",
    org: "KiBO",
    avatarSeed: "bricel-av1",
  },
  {
    quote: "Bricel team are professionals and deliver value.",
    author: "Lawrence",
    org: "Magnum Media",
    avatarSeed: "bricel-av2",
  },
];

export const testimonialPhotos = {
  up: ["bricel-pa1", "bricel-pa2", "bricel-pa3", "bricel-pa4"],
  down: ["bricel-pb1", "bricel-pb2", "bricel-pb3", "bricel-pb4"],
};

export const clientLogos = Array.from({ length: 2 }).flatMap(() => [
  "KiBO",
  "Magnum Media",
  "Client logo",
  "Client logo",
  "Client logo",
  "Client logo",
  "Client logo",
]);

export const footer = {
  strapline: "We communicate with purpose and partner with our clients for the long term",
  getInTouch: "GET IN TOUCH",
  email: "info@bricellimited.com",
  phone: "+256 753 330 288",
  copyright: "Copyright © 2026 Bricel Enterprise Ltd. All Rights Reserved",
  location: "Ntinda, Kampala · Uganda",
};

export const picsum = (seed, width, height) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`;

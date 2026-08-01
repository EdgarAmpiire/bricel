// Static content for the Bricel homepage. Swap for a CMS later.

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

export const workGrid = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  seed: `bricel-w${i + 1}`,
  href: `/work/project-${i + 1}`,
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
  { id: 1, seed: "bricel-f1", tag: "Photography & Filming", title: "KiBO Annual Report Film", href: "/work/kibo-annual-report" },
  { id: 2, seed: "bricel-f2", tag: "Branding & Graphic Design", title: "Magnum Media Rebrand", href: "/work/magnum-media-rebrand" },
  { id: 3, seed: "bricel-f3", tag: "Digital Marketing/Media", title: "Advocacy Campaign for Public Health", href: "/work/advocacy-public-health" },
  { id: 4, seed: "bricel-f4", tag: "Web Design & Development", title: "NGO Impact Platform", href: "/work/ngo-impact-platform" },
];

export const services = [
  {
    number: "001",
    title: "Strategic Communication",
    description: "Communication strategies that align your message with your organization's goals and audience.",
    seed: "bricel-s1",
    href: "/services/strategic-communication",
  },
  {
    number: "002",
    title: "Photography & Filming",
    description: "Professional photography and film production that captures your story with clarity and craft.",
    seed: "bricel-s2",
    href: "/services/photography-filming",
  },
  {
    number: "003",
    title: "Branding & Graphic Design",
    description: "Distinct visual identities and design systems built to carry your brand across every touchpoint.",
    seed: "bricel-s3",
    href: "/services/branding-graphic-design",
  },
  {
    number: "004",
    title: "Digital Marketing/Media",
    description: "Data-informed digital campaigns that grow reach, engagement and measurable impact.",
    seed: "bricel-s4",
    href: "/services/digital-marketing-media",
  },
  {
    number: "005",
    title: "Web Design & Development",
    description: "Fast, accessible websites and platforms engineered to support your communication goals.",
    seed: "bricel-s5",
    href: "/services/web-design-development",
  },
  {
    number: "006",
    title: "Printing & Advertising",
    description: "Print and outdoor advertising produced to a professional finish, from concept to delivery.",
    seed: "bricel-s6",
    href: "/services/printing-advertising",
  },
  {
    number: "007",
    title: "Advocacy & Publicity",
    description: "Publicity and advocacy support that helps causes and campaigns reach the audiences that matter.",
    seed: "bricel-s7",
    href: "/services/advocacy-publicity",
  },
  {
    number: "008",
    title: "Training & Consulting",
    description: "Hands-on training and consulting that builds lasting communication capacity in your team.",
    seed: "bricel-s8",
    href: "/services/training-consulting",
  },
];

export const servicesChipsRowOne = services.map((s) => ({ label: s.title, href: s.href }));
export const servicesChipsRowTwo = [...services].reverse().map((s) => ({ label: s.title, href: s.href }));

export const whyChooseUs = {
  eyebrow: "Why choose us",
  heading: "Our Difference",
  cta: { label: "More about us", href: "/about-us" },
  cards: [
    {
      title: "We Focus on Results",
      body: "Every strategy and campaign we build is measured against real outcomes for your organization, not vanity metrics.",
    },
    {
      title: "We Understand Development and Business",
      body: "Our team brings fluency in both the development sector and the private sector, so our work speaks to both.",
    },
    {
      title: "We Tell Stories That Matter",
      body: "We find the human story inside every brief and tell it with craft, so it lands with the people it's meant for.",
    },
    {
      title: "We Partner for Long-Term Success",
      body: "We build relationships, not one-off projects, working alongside clients as their needs grow and change.",
    },
  ],
};

export const testimonials = [
  {
    quote: "We have worked with Bricel, they know their craft.",
    author: "Veronica",
    org: "KiBO",
    seed: "bricel-t1",
  },
  {
    quote: "Bricel team are professionals and deliver value.",
    author: "Lawrence",
    org: "Magnum Media",
    seed: "bricel-t2",
  },
];

export const testimonialPhotos = {
  left: ["bricel-tp1", "bricel-tp2", "bricel-tp3"],
  right: ["bricel-tp4", "bricel-tp5", "bricel-tp6"],
};

export const clientLogos = services.map((s) => s.title);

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

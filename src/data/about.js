export const hero = {
  title: "About Us",
  breadcrumb: { home: "Home", current: "About Us" },
};

export const teamPhoto = {
  photoId: "photo-1582213782179-e0d53f98f2ca",
  alt: "The Bricel team at work",
};

export const statement = {
  eyebrow: "Who we are",
  heading: "Communication with Purpose",
  lead: "Bricel Enterprise Ltd is a media and communication company helping organizations, businesses, institutions and individuals communicate with purpose and impact.",
  paragraphs: [
    "We believe that effective communication is more than producing beautiful visuals — it is about creating meaningful connections, influencing decisions and delivering results. From strategic communication and documentary production to branding, digital media and print, we work as one accountable team.",
    "Based in Ntinda, Kampala, we partner with NGOs, government institutions, businesses and entrepreneurs across Uganda and the wider region.",
  ],
  cta: { label: "Work with us", href: "/contact" },
};

export const mission = {
  eyebrow: "Our mission",
  text: "To shape and raise brand awareness through creative production, advocacy and advertising.",
};

export const vision = {
  eyebrow: "Our vision",
  text: "Brands that are simple, authentic, attractive and marketable — understood, believed and chosen.",
};

export const valuesSection = {
  eyebrow: "What we stand for",
  heading: "Our Values",
  lead: "Four commitments that decide how we take on work, and how we hand it back.",
};

export const values = [
  { num: "01", title: "Excellence", body: "Every deliverable is held to a standard our clients can put in front of a board or a funder." },
  { num: "02", title: "Integrity", body: "We document what is actually there. Credibility is the only asset a communication partner has." },
  { num: "03", title: "Creativity", body: "Strategy first, then the idea that makes it land — never decoration for its own sake." },
  { num: "04", title: "Partnership", body: "We work closely with our clients, becoming trusted partners committed to their growth." },
];

export const processSection = {
  eyebrow: "How we work",
  heading: "One team, from the brief to the print run",
  photoSeed: "bricel-about-process",
};

export const steps = [
  { num: "001", title: "Listen", body: "We start with your objectives, your audiences and the decisions you need them to make." },
  { num: "002", title: "Plan", body: "Messaging, channels and a production schedule that fits your programme and budget." },
  { num: "003", title: "Produce", body: "Film, photography, design, web and print handled in-house by one accountable team." },
  { num: "004", title: "Deliver", body: "Assets packaged for the platforms you actually use, with the reporting to match." },
];

export const teamSection = {
  eyebrow: "The people",
  heading: "Our Team",
  cta: { label: "Meet everyone", href: "/team" },
};

export const team = [
  { name: "Victor Job", role: "Director & Lead", seed: "bricel-t1" },
  { name: "Solomon Tumusiime", role: "Production Manager", seed: "bricel-t2" },
  { name: "Edgar Ampiire", role: "Operations Manager", src: "/team/edgar-ampiire.jpg" },
  { name: "Derrick Mubiru", role: "Head of Photography", seed: "bricel-t4" },
];

export const logos = Array.from({ length: 2 }).flatMap(() => [
  "Strategic Communication",
  "Photography & Filming",
  "Branding & Graphic Design",
  "Digital Marketing/Media",
  "Web Design & Development",
  "Printing & Advertising",
  "Advocacy & Publicity",
  "Training & Consulting",
]);

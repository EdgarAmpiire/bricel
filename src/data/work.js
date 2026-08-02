export const hero = {
  title: "Our Work",
  breadcrumb: { home: "Home", current: "Work" },
  eyebrow: "Some of our work",
  heading: "Films, frames and publications we made for people doing real work",
  intro:
    "This is some of the work we have done — documentaries, event coverage, portraiture, annual reports and identity systems produced across Uganda for NGOs, government programmes and growing businesses. Browse by section below, or open any piece to view it full frame.",
  introEmphasis: "some of the work we have done",
};

export const stats = [
  { n: "180+", k: "Films delivered" },
  { n: "40k", k: "Frames archived" },
  { n: "12", k: "Years shooting" },
];

export const KINDS = {
  film: { label: "Film & Video", dot: "#D02053" },
  photo: { label: "Photography", dot: "#8DD8F8" },
  pub: { label: "Publications", dot: "#00416A" },
  design: { label: "Graphic Design", dot: "#4b6579" },
};

export const blurbs = {
  film: "Documentaries, brand films, event reels and drone work — scripted, shot and finished in house.",
  photo: "Assignment and studio photography: portraiture, events, field documentation and product.",
  pub: "Annual reports, briefs and corporate profiles — editorial design through to print supervision.",
  design: "Identity systems, campaign toolkits and infographics that keep a brand consistent everywhere.",
};

export const WORKS = [
  { id: 1, cat: "film", title: "Every Mile Counts", client: "Ministry of Health · Documentary", desc: "A feature documentary following community health teams across three districts, from first light to last patient.", meta: "14:22", span: 4, ratio: "16 / 9", seed: "bricel-w1" },
  { id: 2, cat: "photo", title: "Faces of the Harvest", client: "AgriGrow Uganda", desc: "Portrait series with smallholder farmers at the close of the season — shot on location in Mbale.", span: 2, ratio: "4 / 5", seed: "bricel-w2" },
  { id: 3, cat: "photo", title: "Ntinda Site Survey", client: "Bricel Field Archive", desc: "Site reconnaissance and progress photography documenting a six-month build in Ntinda.", span: 2, ratio: "4 / 5", seed: "bricel-w3" },
  { id: 4, cat: "film", title: "Clean Water, Closer", client: "WaterAid · Impact reel", desc: "Short impact reel showing how one borehole changed the school day for 400 children.", meta: "3:08", span: 4, ratio: "16 / 9", seed: "bricel-w4" },
  { id: 5, cat: "pub", title: "Annual Report 2025", client: "Uganda Youth Fund", desc: "Full 92-page annual report — editorial design, data visualisation, photography and print supervision.", span: 2, ratio: "3 / 4", seed: "bricel-w5" },
  { id: 6, cat: "design", title: "Kilimo Identity System", client: "Kilimo Foods", desc: "Complete identity system: logo, packaging, colour and type rules, rolled out across retail.", span: 2, ratio: "1 / 1", seed: "bricel-w6" },
  { id: 7, cat: "film", title: "Kampala at Six", client: "Stanbic · Brand film", desc: "A one-minute brand film about the city waking up, cut to an original score.", meta: "1:45", span: 2, ratio: "1 / 1", seed: "bricel-w7" },
  { id: 8, cat: "photo", title: "Graduation Day", client: "Makerere Alumni Assoc.", desc: "Full-day ceremony coverage — 1,200 frames delivered and colour graded within 48 hours.", span: 4, ratio: "16 / 9", seed: "bricel-w8" },
  { id: 9, cat: "pub", title: "Health Systems Brief", client: "UNICEF Uganda", desc: "A policy brief translated into clear spreads, charts and iconography for non-technical readers.", span: 2, ratio: "3 / 4", seed: "bricel-w9" },
  { id: 10, cat: "film", title: "Voices from Karamoja", client: "Oxfam · Field series", desc: "Five-part field series recording pastoralist voices on climate, water and livelihood.", meta: "22:10", span: 3, ratio: "3 / 2", seed: "bricel-w10" },
  { id: 11, cat: "photo", title: "Portrait Sessions", client: "Bricel Studio", desc: "Studio and environmental portraiture for leadership pages, profiles and press use.", span: 3, ratio: "3 / 2", seed: "bricel-w11" },
  { id: 12, cat: "design", title: "Launch Campaign Kit", client: "Ruby Telecom", desc: "Campaign toolkit spanning outdoor, print, social templates and in-store activation.", span: 2, ratio: "4 / 5", seed: "bricel-w12" },
  { id: 13, cat: "design", title: "Infographic Series", client: "Ministry of Water", desc: "A run of twelve infographics turning national water data into shareable visuals.", span: 2, ratio: "4 / 5", seed: "bricel-w13" },
  { id: 14, cat: "pub", title: "Corporate Profile", client: "Nile Logistics", desc: "Corporate profile design and photography for a logistics firm entering new markets.", span: 2, ratio: "4 / 5", seed: "bricel-w14" },
  { id: 15, cat: "film", title: "Founders' Table", client: "Enterprise Uganda · Series", desc: "Interview-led series with founders on building businesses in Uganda.", meta: "8:36", span: 4, ratio: "16 / 9", seed: "bricel-w15" },
  { id: 16, cat: "photo", title: "Night Market", client: "Kampala City Festival", desc: "Documentary night photography across the festival's food and craft stalls.", span: 2, ratio: "4 / 5", seed: "bricel-w16" },
];

export const orderedWorks = () => Object.keys(KINDS).flatMap((k) => WORKS.filter((w) => w.cat === k));

export const sections = Object.keys(KINDS).map((k, si) => {
  const items = WORKS.filter((w) => w.cat === k);
  return {
    id: k,
    num: String(si + 1).padStart(2, "0"),
    label: KINDS[k].label,
    blurb: blurbs[k],
    items,
  };
});

export const logos = Array.from({ length: 2 }).flatMap(() => [
  "Documentary",
  "Event Coverage",
  "Portraiture",
  "Annual Reports",
  "Brand Identity",
  "Drone Films",
]);

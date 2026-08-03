export const hero = {
  title: "Our Team",
  breadcrumb: { home: "Home", current: "Team" },
};

export const intro = {
  eyebrow: "The people",
  heading: "A small in-house team that shoots, designs, writes and ships",
  body: "No handing your project down a chain of freelancers. The same people who sit in the briefing are the ones behind the camera, on the edit and at the printer — which is why work leaves here on time and on message.",
};

export const stats = [
  { n: "12", k: "Years in Kampala" },
  { n: "7", k: "In-house crew" },
  { n: "6", k: "Disciplines covered" },
];

const roster = [
  { role: "Founder & Lead", seed: "bricel-t1" },
  { role: "Creative Director", seed: "bricel-t2" },
  { role: "Head of Production", seed: "bricel-t3" },
  { role: "Communications Lead", seed: "bricel-t4" },
  { role: "Photographer / Editor", seed: "bricel-t5" },
  { role: "Designer", seed: "bricel-t6" },
  { role: "Print & Advertising", seed: "bricel-t7" },
];

export const team = roster.map((t, i) => ({
  ...t,
  name: "Team member",
  num: String(i + 1).padStart(2, "0"),
}));

export const skills = Array.from({ length: 2 }).flatMap(() => [
  "Direction",
  "Cinematography",
  "Editing",
  "Photography",
  "Design",
  "Copywriting",
]);

export const openRolesSection = {
  eyebrow: "Join us",
  heading: "Open Roles",
  body: "We hire for attitude and train for craft. Send a reel, a portfolio, or three frames you are proud of.",
  cta: { label: "Send an application", href: "mailto:info@bricellimited.com" },
};

export const roles = [
  { title: "Videographer / Editor", meta: "Full time · Ntinda, Kampala" },
  { title: "Graphic Designer", meta: "Full time · Ntinda, Kampala" },
  { title: "Communications Officer", meta: "Full time · Ntinda, Kampala" },
  { title: "Production Intern", meta: "3 months · Rolling intake" },
];

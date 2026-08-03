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
  { name: "Team member", role: "Director & Lead", seed: "bricel-t1" },
  { name: "Team member", role: "Production Manager", seed: "bricel-t2" },
  { name: "Edgar Ampiire", role: "Operations Manager", src: "/team/edgar-ampiire.jpg" },
  { name: "Team member", role: "Director of Photography", seed: "bricel-t4" },
  { name: "Team member", role: "Head of Editing", seed: "bricel-t5" },
  { name: "Team member", role: "Head of Design", seed: "bricel-t6" },
  { name: "Team member", role: "Editor", seed: "bricel-t7" },
];

export const team = roster.map((t, i) => ({
  ...t,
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

export type ExperienceItem = {
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2025 — Present",
    title: "Freelance Full-Stack Developer",
    organization: "Remote / Independent",
    description:
      "Building focused web apps for small businesses and founders: scoping, UI, API, database, auth and deployment. Working async with written updates and preview links.",
    tags: ["Next.js", "Express", "MongoDB", "Vercel"],
  },
  {
    period: "2024 — 2025",
    title: "Independent Product Work",
    organization: "MentorLagbe · BookNook · Bazar Dor · IronPulse",
    description:
      "Designed and shipped four public products, including a role-based tuition marketplace with Stripe payments and a community library with borrow/return workflows.",
    tags: ["Full-stack", "Better Auth", "Stripe", "TypeScript"],
  },
  {
    period: "2024 — 2025",
    title: "Full-Stack Web Development Program",
    organization: "Programming Hero",
    description:
      "Intensive project-based training across JavaScript, React, Next.js, Node.js, Express and MongoDB. Built and deployed production-style assignments with deadlines.",
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
  },
];

export const education = [
  {
    title: "Full-Stack Web Development",
    organization: "Programming Hero",
    detail:
      "Project-based curriculum covering React, Next.js, Express, MongoDB, authentication and deployment.",
    period: "2024 — 2025",
  },
  {
    title: "Self-directed engineering practice",
    organization: "Official docs, open source and shipping",
    detail:
      "Ongoing study of the Next.js App Router, Better Auth, MongoDB schema design, accessibility and web performance.",
    period: "Ongoing",
  },
] as const;

export const languages = [
  { name: "Bangla", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
] as const;

export const targetRoles = [
  "Junior Full-Stack Developer",
  "React / Next.js Developer",
  "Node.js Developer",
] as const;

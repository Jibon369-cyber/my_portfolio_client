export type Service = {
  title: string;
  icon: "app" | "landing" | "api" | "auth";
  description: string;
  deliverables: string[];
  timeline: string;
};

export const services: Service[] = [
  {
    title: "Full-stack web apps",
    icon: "app",
    description:
      "A complete product slice: Next.js frontend, Express API, MongoDB models, authentication, dashboards and deployment.",
    deliverables: [
      "Typed Next.js App Router frontend",
      "Express + MongoDB API",
      "Auth, roles and protected routes",
      "Preview deploy and handover docs",
    ],
    timeline: "2–4 weeks",
  },
  {
    title: "Landing pages & business sites",
    icon: "landing",
    description:
      "A fast, responsive site that makes the offer obvious and gives visitors one clear next step.",
    deliverables: [
      "Mobile-first responsive build",
      "SEO metadata and Open Graph",
      "Contact form or booking CTA",
      "Lighthouse-focused polish",
    ],
    timeline: "3–7 days",
  },
  {
    title: "REST API development",
    icon: "api",
    description:
      "A clean API for your frontend or mobile app, with validation, consistent responses and the indexes to keep it quick.",
    deliverables: [
      "Express 5 route structure",
      "MongoDB collections and indexes",
      "Zod validation and error contracts",
      "Postman collection and README",
    ],
    timeline: "1–2 weeks",
  },
  {
    title: "Auth & dashboard setup",
    icon: "auth",
    description:
      "Add real accounts to an existing app: Better Auth or JWT, role-based dashboards, and server-enforced permissions.",
    deliverables: [
      "Better Auth or JWT integration",
      "Role and permission model",
      "Protected client routes + API guards",
      "Session refresh and sign-out flows",
    ],
    timeline: "3–7 days",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    body: "A 30-minute call and a short written brief. We agree on the user, the problem, the must-haves and what success looks like.",
  },
  {
    number: "02",
    title: "Plan",
    body: "You get a scope, milestone list, stack decision and timeline in writing before any code is written.",
  },
  {
    number: "03",
    title: "Build",
    body: "Small commits, a preview deployment, and an async update every two working days. You can test each milestone.",
  },
  {
    number: "04",
    title: "Polish",
    body: "Responsive checks, keyboard and contrast pass, Lighthouse run, error states and empty states.",
  },
  {
    number: "05",
    title: "Launch",
    body: "Production deploy, environment variables, custom domain, README and a walkthrough so you can maintain it.",
  },
] as const;

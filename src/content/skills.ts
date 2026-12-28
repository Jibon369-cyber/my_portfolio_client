export type SkillGroup = {
  title: string;
  icon: "frontend" | "backend" | "database" | "auth" | "tools";
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    blurb: "Interfaces that stay fast on a mid-range phone.",
    items: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript (ES2023)",
      "TypeScript",
      "React 19",
      "Next.js 16 App Router",
      "Responsive design",
    ],
  },
  {
    title: "Backend",
    icon: "backend",
    blurb: "APIs with predictable shapes and honest error states.",
    items: [
      "Node.js",
      "Express 5",
      "REST API design",
      "JWT authentication",
      "Server-side validation",
      "Rate limiting",
      "Error handling",
      "Nodemailer",
    ],
  },
  {
    title: "Database",
    icon: "database",
    blurb: "Schemas shaped around how the product is actually read.",
    items: [
      "MongoDB",
      "Native MongoDB driver",
      "Schema design",
      "Indexing",
      "Aggregation basics",
      "Data modelling",
      "Seeding scripts",
    ],
  },
  {
    title: "Auth & Security",
    icon: "auth",
    blurb: "Sessions and roles enforced where they matter: the server.",
    items: [
      "Better Auth",
      "Email/password",
      "Google OAuth",
      "JWT sessions",
      "Role-based access",
      "Protected routes",
      "Environment secrets",
      "HTTPS deployment",
    ],
  },
  {
    title: "Tools & Workflow",
    icon: "tools",
    blurb: "The boring tools that make remote work predictable.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "npm",
      "Figma",
      "Slack",
      "Notion",
      "Trello",
      "Jira",
    ],
  },
];

export const currentlyLearning = [
  "Testing with Vitest and Playwright",
  "PostgreSQL and Prisma",
  "Docker fundamentals",
] as const;

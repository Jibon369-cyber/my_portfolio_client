import type { StaticImageData } from "next/image";

import mentorCover from "@/assets/projects/mentorlagbe-hero.webp";
import mentorFull from "@/assets/projects/mentorlagbe.webp";
import mentorPricing from "@/assets/projects/mentorlagbe-pricing.webp";
import mentorMobile from "@/assets/projects/mentorlagbe-mobile.webp";

import booknookCover from "@/assets/projects/booknook.webp";
import booknookBooks from "@/assets/projects/booknook-books.webp";
import booknookMobile from "@/assets/projects/booknook-mobile.webp";

import bazarCover from "@/assets/projects/bazardor.webp";
import bazarCategory from "@/assets/projects/bazardor-category.webp";
import bazarMobile from "@/assets/projects/bazardor-mobile.webp";

import ironCover from "@/assets/projects/ironpulse.webp";
import ironTrainers from "@/assets/projects/ironpulse-trainers.webp";
import ironMobile from "@/assets/projects/ironpulse-mobile.webp";

export type ProjectCategory = "Full-stack" | "Frontend";

export type ProjectRepo = {
  label: string;
  href: string;
};

export type ProjectGalleryItem = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

export type ProjectChallenge = {
  title: string;
  problem: string;
  solution: string;
  code?: string;
  codeLanguage?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  timeline: string;
  category: ProjectCategory;
  status: string;
  cover: StaticImageData;
  coverAlt: string;
  gallery: ProjectGalleryItem[];
  tech: string[];
  highlights: string[];
  live: string;
  repos: ProjectRepo[];
  problem: string[];
  roleDetails: string[];
  features: { title: string; description: string }[];
  stack: { area: string; technologies: string }[];
  challenges: ProjectChallenge[];
  result: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "mentorlagbe",
    title: "MentorLagbe",
    tagline:
      "Tuition and mentorship marketplace with verified tutors, role-based dashboards and Stripe payments.",
    summary:
      "A two-sided marketplace where students compare verified tutors by subject, level, mode and budget, apply in one click, and track every response.",
    year: "2025",
    role: "Solo full-stack developer",
    timeline: "6 weeks",
    category: "Full-stack",
    status: "Live · full-stack demo",
    cover: mentorCover,
    coverAlt:
      "MentorLagbe homepage with a tuition search bar and a live batch preview panel",
    gallery: [
      {
        src: mentorFull,
        alt: "MentorLagbe desktop homepage in light mode",
        caption:
          "The public homepage: search, subject shortcuts, platform stats and a live preview of approved batches.",
      },
      {
        src: mentorPricing,
        alt: "MentorLagbe pricing page with tutor and student plans",
        caption:
          "Separate tutor and student plans, with Stripe Checkout for the Pro tiers.",
      },
      {
        src: mentorMobile,
        alt: "MentorLagbe mobile homepage",
        caption:
          "Mobile-first layout. The same search and trust signals fit a 390px viewport.",
      },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Express 5",
      "MongoDB",
      "Stripe",
      "JWT",
      "Vercel",
    ],
    highlights: [
      "Three roles: student, tutor, admin",
      "Stripe Checkout + server-side verification",
      "40+ REST endpoints",
      "Admin moderation queue",
    ],
    live: "https://mentor-lagbe-client-site.vercel.app",
    repos: [
      {
        label: "Client repo",
        href: "https://github.com/Jibon369-cyber/mentor-lagbe-client-site",
      },
      {
        label: "Server repo",
        href: "https://github.com/Jibon369-cyber/mentor-lagbe-server-site",
      },
    ],
    problem: [
      "In Bangladesh, finding a trustworthy tutor often happens through scattered Facebook groups and phone chains. Students cannot compare subject, class level, online or home mode and monthly budget in one place. Tutors have no simple pipeline for applications, and there is no obvious signal that a listing was reviewed.",
      "MentorLagbe turns that into a structured marketplace: students browse admin-approved tuitions, apply with their phone and preferred schedule, and track responses. Tutors manage listings and applicants. Admins moderate both users and tuitions.",
    ],
    roleDetails: [
      "I built the product end to end as a solo developer. I designed the MongoDB collections, wrote the Express API, built the Next.js App Router client, and deployed the client and API separately on Vercel.",
      "On the frontend I owned the design system, the public marketplace, the three dashboards, the application flow and the Stripe return pages. On the backend I owned Better Auth integration, JWT issuing, role middleware, validation, Stripe session creation and verification, notifications and the seed script.",
    ],
    features: [
      {
        title: "Verified tuition marketplace",
        description:
          "Search and filter approved tuitions by subject, class level, mode and budget. Only admin-approved listings appear publicly.",
      },
      {
        title: "Three role dashboards",
        description:
          "Students track applications and bookmarks. Tutors manage listings and accept or reject applicants. Admins moderate users, tuitions and payments.",
      },
      {
        title: "Application workflow",
        description:
          "Apply with phone and schedule, cancel a pending application, and leave a review once an application is accepted.",
      },
      {
        title: "Stripe payments",
        description:
          "Tutor and student Pro plans use Stripe Checkout. The server creates the session and verifies it before upgrading the plan.",
      },
      {
        title: "Auth with Better Auth + JWT",
        description:
          "Email/password and Google sign-in. The Express API verifies a bearer JWT on protected routes and enforces roles server-side.",
      },
      {
        title: "Notifications and profiles",
        description:
          "Unread counts poll only while the tab is visible. Profile images upload through ImgBB and save to MongoDB.",
      },
    ],
    stack: [
      {
        area: "Frontend",
        technologies:
          "Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, shadcn/Base UI",
      },
      {
        area: "Backend",
        technologies: "Node.js, Express 5, REST API, JWT middleware, Zod-style validation",
      },
      { area: "Database", technologies: "MongoDB (native driver), indexed collections" },
      {
        area: "Auth",
        technologies: "Better Auth, Google OAuth, role-based access control",
      },
      { area: "Payments", technologies: "Stripe Checkout, server-side session verification" },
      { area: "Deployment", technologies: "Vercel (client + API), MongoDB Atlas, ImgBB" },
    ],
    challenges: [
      {
        title: "Better Auth sessions did not authenticate Express routes",
        problem:
          "Better Auth manages a session cookie on the Next.js origin. The Express API expected a bearer token, so protected calls returned 401 even after a successful sign-in.",
        solution:
          "After the session loads, the client requests a short-lived JWT from the API and keeps it in memory. A shared api() helper attaches it to every request. Keeping the token out of localStorage limits the blast radius of an XSS bug.",
        code: `// src/lib/api.ts (simplified)
let token: string | null = null;

export function setToken(next: string | null) {
  token = next;
}

export async function api<T>(path: string, options: RequestInit = {}) {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", \`Bearer \${token}\`);

  const res = await fetch(\`/api\${path}\`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}`,
        codeLanguage: "ts",
      },
      {
        title: "A hard refresh logged users out",
        problem:
          "The dashboard redirected as soon as the user object was null. On a hard refresh, the session and database user had not loaded yet, so null did not mean logged out.",
        solution:
          "The auth context tracks which email it has finished loading and exposes loading until both the session and the database user are ready. The dashboard waits for that flag before redirecting. Client guards remain UX only; the API checks the role on every protected route.",
        code: `// dashboard/layout.tsx (simplified)
const loading = isPending || loadedFor !== email;

useEffect(() => {
  if (loading) return; // wait for session + database user
  if (!user) router.replace("/sign-in");
  else if (wrongSection) router.replace(\`/dashboard/\${user.role}\`);
}, [loading, user, wrongSection, router]);`,
        codeLanguage: "tsx",
      },
      {
        title: "Stripe verification had to be idempotent",
        problem:
          "The success page could mount more than once, and a signed-out user could open the return URL without a valid session. Verifying twice risked duplicate payment records.",
        solution:
          "The client guards verification with a ref and the server verifies the Checkout Session with Stripe before writing the payment. The success page shows a sign-in state when no session exists. A webhook is the next hardening step for users who close the tab before returning.",
      },
    ],
    result: [
      "MentorLagbe is live with the client and API deployed separately. The demo covers the full student, tutor and admin loop plus a Stripe checkout return flow.",
      "There are no public user metrics yet. The honest next step is seeding real tuitions, adding automated API tests, and moving payment upgrades to a Stripe webhook.",
    ],
    featured: true,
  },
  {
    slug: "booknook",
    title: "BookNook",
    tagline:
      "Community library where readers add books, borrow them for 7, 14 or 30 days, and track returns.",
    summary:
      "A full-stack community library with a searchable catalog, personal book management and a borrow/return dashboard with due dates.",
    year: "2025",
    role: "Solo full-stack developer",
    timeline: "4 weeks",
    category: "Full-stack",
    status: "Live · full-stack demo",
    cover: booknookCover,
    coverAlt:
      "BookNook homepage with a dark hero, bookshelf background and a Browse Books call to action",
    gallery: [
      {
        src: booknookCover,
        alt: "BookNook homepage hero",
        caption:
          "The public landing page: a dark, library-inspired hero with a single clear browse action.",
      },
      {
        src: booknookBooks,
        alt: "BookNook library catalog with book cards and availability",
        caption:
          "The catalog supports search, category filters and clear availability counts.",
      },
      {
        src: booknookMobile,
        alt: "BookNook mobile homepage",
        caption:
          "The mobile layout keeps the hero readable and the primary action within thumb reach.",
      },
    ],
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Express 5",
      "MongoDB",
      "JWT",
      "Vercel",
    ],
    highlights: [
      "Borrow windows: 7, 14 or 30 days",
      "My Borrows dashboard",
      "Add, edit and delete own books",
      "Protected routes + JWT API",
    ],
    live: "https://booknob-client.vercel.app",
    repos: [
      {
        label: "Client repo",
        href: "https://github.com/Jibon369-cyber/booknob-client",
      },
      {
        label: "Server repo",
        href: "https://github.com/Jibon369-cyber/booknook-server",
      },
    ],
    problem: [
      "Personal bookshelves are full of titles that neighbours would happily read, but lending is usually a group-chat promise with no record of who has what or when it is due back.",
      "BookNook gives a community one shared catalog with clear availability and a borrowing window. A reader can add a book, see what is available, borrow it for 7, 14 or 30 days, and track the return date in one place.",
    ],
    roleDetails: [
      "I built the full product as a solo developer: the Next.js client, the Express API, the Better Auth and JWT integration, the MongoDB collections for books and borrow records, and the borrow/return dashboard.",
      "The frontend focuses on a calm, library-like visual language with strong contrast and clear availability states. The backend keeps the borrowing rules and ownership checks out of the UI.",
    ],
    features: [
      {
        title: "Searchable catalog",
        description:
          "Browse books by title or author, filter by category, and see how many copies are available before borrowing.",
      },
      {
        title: "Add and manage books",
        description:
          "Signed-in readers can add their own books, edit the details, and remove a listing they no longer want to share.",
      },
      {
        title: "Flexible borrow windows",
        description:
          "Borrow for 7, 14 or 30 days. The server records the borrow date and due date, and the UI surfaces the deadline.",
      },
      {
        title: "My Borrows dashboard",
        description:
          "A personal view of active borrows, due dates and returned books, with a clear return action.",
      },
      {
        title: "Auth and protected routes",
        description:
          "Better Auth handles email/password sessions. The Express API verifies a JWT and checks ownership before mutations.",
      },
      {
        title: "Responsive dark/light UI",
        description:
          "A mobile-first layout with a persistent theme toggle and accessible focus states.",
      },
    ],
    stack: [
      {
        area: "Frontend",
        technologies: "Next.js 16 App Router, TypeScript, Tailwind CSS, shadcn/Base UI",
      },
      { area: "Backend", technologies: "Node.js, Express 5, REST API, JWT middleware" },
      { area: "Database", technologies: "MongoDB (native driver), books and borrow collections" },
      { area: "Auth", technologies: "Better Auth, protected routes, ownership checks" },
      { area: "Deployment", technologies: "Vercel (client + API), MongoDB Atlas" },
    ],
    challenges: [
      {
        title: "Keeping availability honest",
        problem:
          "If the UI only decrements a number locally, two readers can borrow the last copy at the same time. The catalog then lies about what is available.",
        solution:
          "Borrowing is a server decision. The API checks the current availability, writes a borrow record with borrowedAt and dueAt, and only then updates the book. Returning reverses the change. The client treats the server response as the source of truth and refreshes the catalog after a mutation.",
        code: `// POST /api/books/:id/borrow (simplified)
const book = await books.findOne({ _id: toObjectId(id) });
if (!book || book.availableCopies < 1) {
  return res.status(409).json({ message: "No copies available" });
}

await borrows.insertOne({
  bookId: book._id,
  userId: new ObjectId(req.user.id),
  borrowedAt: new Date(),
  dueAt: addDays(new Date(), days), // 7, 14 or 30
  returnedAt: null,
});

await books.updateOne(
  { _id: book._id },
  { $inc: { availableCopies: -1 } },
);`,
        codeLanguage: "js",
      },
      {
        title: "A separate API meant a second auth system",
        problem:
          "The Next.js app had a Better Auth session cookie, but the Express API needed a verifiable identity for every request.",
        solution:
          "The client exchanges the Better Auth session for a short-lived JWT and sends it as a bearer token. The API verifies the token, loads the user, and rejects mutations that do not own the book. The token is held in memory rather than localStorage.",
      },
      {
        title: "Empty and error states were part of the product",
        problem:
          "A library can be empty, a search can return nothing, and a borrow can fail because someone else took the last copy. Those states are easy to forget and make an app feel broken.",
        solution:
          "Every list has an intentional empty state, mutations surface a toast with the server message, and the borrow button reflects availability before the request. The result is a demo that still explains itself when there is no data.",
      },
    ],
    result: [
      "BookNook is live with 16 books in the demo catalog and a working borrow/return flow. The client and API deploy independently.",
      "The next improvements are pagination for a larger catalog, automated tests around the borrow rules, and email reminders before a due date.",
    ],
    featured: true,
  },
  {
    slug: "bazar-dor",
    title: "Bazar Dor",
    tagline:
      "Bangla daily market-price tracker that turns commodity prices into clear percent changes.",
    summary:
      "A Bangla-first dashboard for rice, lentils, oil, vegetables, fish, meat and spices, with category pages and day-over-day price movement.",
    year: "2025",
    role: "Solo developer",
    timeline: "2 weeks",
    category: "Full-stack",
    status: "Live · auth + live price data",
    cover: bazarCover,
    coverAlt:
      "Bazar Dor homepage in Bangla with a green market illustration and a price ticker",
    gallery: [
      {
        src: bazarCover,
        alt: "Bazar Dor Bangla homepage with price ticker",
        caption:
          "The homepage leads with today's market and a ticker of the biggest price moves.",
      },
      {
        src: bazarCategory,
        alt: "Bazar Dor rice category page with price cards",
        caption:
          "Each category page shows products, current price and a percent-change badge.",
      },
      {
        src: bazarMobile,
        alt: "Bazar Dor mobile homepage",
        caption:
          "The Bangla layout is tested at 390px, with large tap targets and readable prices.",
      },
    ],
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "Better Auth",
      "MongoDB",
      "REST API",
      "Vercel",
    ],
    highlights: [
      "7 commodity categories",
      "Day-over-day percent change",
      "Bangla-first responsive UI",
      "Email, Google and GitHub auth",
    ],
    live: "https://bazar-dor-a7-sandy.vercel.app",
    repos: [
      {
        label: "GitHub repo",
        href: "https://github.com/Jibon369-cyber/bazar-dor-a7",
      },
    ],
    problem: [
      "Daily commodity prices in Bangladesh move constantly, but the information is scattered across markets, news reports and word of mouth. A family planning the week's shopping has no quick way to see what became more expensive today.",
      "Bazar Dor puts rice, lentils, oil, vegetables, fish, meat and spices in one Bangla-first dashboard. Each product shows today's price and a percent-change badge, and each category has its own page with sorting and filtering.",
    ],
    roleDetails: [
      "I built the Next.js App Router frontend, the data normalization layer, the category routes, sorting and filtering, the Better Auth profile flow and the responsive Bangla layout.",
      "The price data comes from a public REST API. My work is the product layer around it: consistent types, resilient loading states, readable Bangla typography and a comparison-focused interface.",
    ],
    features: [
      {
        title: "Daily price dashboard",
        description:
          "A single view of today's market with a ticker of the largest price movements across categories.",
      },
      {
        title: "Seven category pages",
        description:
          "Rice, lentils, oil, vegetables, fish, meat and spices each have a dedicated page with product cards.",
      },
      {
        title: "Percent-change indicators",
        description:
          "Up, down and flat states are shown with color, an arrow and a percentage — not color alone.",
      },
      {
        title: "Sort and filter",
        description:
          "Sort products by price or movement and narrow the list without leaving the category.",
      },
      {
        title: "Authentication and profile",
        description:
          "Better Auth supports email/password, Google and GitHub. Profile pages are protected and redirect signed-out users.",
      },
      {
        title: "Bangla-first responsive design",
        description:
          "Readable Bangla line heights, large tap targets and a mobile layout that keeps prices scannable.",
      },
    ],
    stack: [
      {
        area: "Frontend",
        technologies: "Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, daisyUI",
      },
      { area: "Data", technologies: "Public REST API, normalization layer, typed product models" },
      { area: "Auth", technologies: "Better Auth, Google and GitHub OAuth, protected profile" },
      { area: "Database", technologies: "MongoDB for auth and profile data" },
      { area: "Deployment", technologies: "Vercel, MongoDB Atlas" },
    ],
    challenges: [
      {
        title: "The upstream API was not shaped for the UI",
        problem:
          "Product and category payloads were inconsistent, and missing fields could break a price card or a percent calculation.",
        solution:
          "I added a normalization layer that maps every response to a single Product type, guards missing values, and returns a safe display value. Components never read raw API fields, so a shape change is contained in one place.",
        code: `type Product = {
  id: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  changePercent: number;
};

function normalizeProduct(raw: unknown): Product | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;
  const price = Number(item.price);
  if (!Number.isFinite(price)) return null;

  return {
    id: String(item.id ?? ""),
    name: String(item.name ?? "Unknown product"),
    category: String(item.category ?? "other"),
    unit: String(item.unit ?? "kg"),
    price,
    changePercent: Number(item.changePercent ?? 0),
  };
}`,
        codeLanguage: "ts",
      },
      {
        title: "Bangla typography needed its own rhythm",
        problem:
          "Default Latin line heights and number styles made dense price cards feel cramped, especially on a phone.",
        solution:
          "I increased line height for Bangla body text, kept prices in a tabular numeric style, and separated the price from the unit so the number stays scannable. Percent badges combine an arrow, a sign and a label so the meaning does not depend on color.",
      },
      {
        title: "Public pages had to stay fast while auth loaded",
        problem:
          "A data-heavy public dashboard should not wait for an auth session before rendering prices.",
        solution:
          "The price views render independently of the session. Only the profile route requires auth. The header reads the session without blocking the main content, and signed-out users can still use the entire price experience.",
      },
    ],
    result: [
      "Bazar Dor is live with seven categories and more than 30 products, and the Bangla layout has been tested from 390px upward.",
      "Prices come from a public API rather than scraping. The next step is a scheduled snapshot job so the app can show real week-over-week trends instead of only the current comparison.",
    ],
    featured: true,
  },
  {
    slug: "ironpulse",
    title: "IronPulse",
    tagline:
      "Gym and martial-arts website with programs, trainer profiles, a weekly schedule and membership plans.",
    summary:
      "A dark, high-contrast multi-page frontend for a fitness brand, built around reusable components and dynamic routes.",
    year: "2025",
    role: "Solo frontend developer",
    timeline: "1 week",
    category: "Frontend",
    status: "Live · frontend showcase",
    cover: ironCover,
    coverAlt:
      "IronPulse dark homepage with a strength-training hero illustration and red calls to action",
    gallery: [
      {
        src: ironCover,
        alt: "IronPulse homepage hero and program cards",
        caption:
          "The homepage pairs a strong hero with three program tracks and a clear join action.",
      },
      {
        src: ironTrainers,
        alt: "IronPulse trainer directory",
        caption:
          "Trainer profiles are data-driven and each card links to a dynamic profile route.",
      },
      {
        src: ironMobile,
        alt: "IronPulse mobile homepage",
        caption:
          "The mobile layout keeps the dark identity and turns the navigation into an accessible menu.",
      },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "next/image",
      "Dynamic routes",
      "Vercel",
    ],
    highlights: [
      "3 program tracks",
      "4 martial-arts style pages",
      "Trainer directory + profiles",
      "Membership and schedule pages",
    ],
    live: "https://iron-pulse-steel.vercel.app",
    repos: [
      {
        label: "GitHub repo",
        href: "https://github.com/Jibon369-cyber/iron-pulse",
      },
    ],
    problem: [
      "A gym needs more than a hero image. Prospective members want to understand the programs, meet the coaches, check the weekly schedule and compare membership tiers before they walk in.",
      "IronPulse packages that into a fast, dark, mobile-friendly site with a clear path from interest to a membership enquiry.",
    ],
    roleDetails: [
      "I designed and built the multi-page Next.js frontend: reusable program, trainer and schedule components, dynamic routes for martial-arts styles and trainer profiles, the responsive navigation and the membership layout.",
      "This is intentionally a frontend showcase. The contact form is a UI demo, and connecting it to a real API is the next step — not something I pretend is already finished.",
    ],
    features: [
      {
        title: "Three program tracks",
        description:
          "Gym training, martial arts and personal training each have a dedicated page with outcomes and a CTA.",
      },
      {
        title: "Dynamic martial-arts pages",
        description:
          "Boxing, Muay Thai, Judo and Taekwondo share one route and data source, with a clean 404 for unknown styles.",
      },
      {
        title: "Trainer directory",
        description:
          "A data-driven directory with individual profile pages for each coach.",
      },
      {
        title: "Weekly schedule",
        description:
          "A readable timetable of day, time, program and trainer, designed to stay scannable on mobile.",
      },
      {
        title: "Membership tiers",
        description:
          "Three plans with price, features and a join CTA, laid out for quick comparison.",
      },
      {
        title: "Responsive dark design",
        description:
          "A high-contrast fitness identity with accessible focus states and a mobile menu.",
      },
    ],
    stack: [
      {
        area: "Frontend",
        technologies: "Next.js 16 App Router, React 19, TypeScript, Tailwind CSS",
      },
      { area: "Rendering", technologies: "Server Components, dynamic routes, generateStaticParams" },
      { area: "Media", technologies: "next/image, local optimized assets, lazy loading" },
      { area: "Deployment", technologies: "Vercel" },
    ],
    challenges: [
      {
        title: "Dynamic routes without broken pages",
        problem:
          "Martial-arts styles and trainer profiles both use dynamic segments. An unknown slug should return a real 404, not an empty shell.",
        solution:
          "Each dynamic route validates the slug against its data source and calls notFound() when there is no match. Known slugs are generated at build time, so the common paths are static and fast.",
        code: `export function generateStaticParams() {
  return Object.keys(styles).map((style) => ({ style }));
}

export default async function StylePage({ params }) {
  const { style } = await params;
  const data = styles[style];
  if (!data) notFound();
  return <StyleDetail data={data} />;
}`,
        codeLanguage: "tsx",
      },
      {
        title: "An image-heavy design that still loads quickly",
        problem:
          "Fitness sites lean on large photography. Shipping raw images would hurt the largest contentful paint on mobile.",
        solution:
          "All imagery goes through next/image with explicit sizes, local optimized assets and lazy loading below the fold. The hero image is the only priority asset.",
      },
      {
        title: "Mobile navigation with a strong visual identity",
        problem:
          "A seven-item navigation does not fit a phone, and a dark theme makes focus states easy to lose.",
        solution:
          "The desktop nav collapses into a labelled menu button with a clear open/closed state. Links close the menu on navigation, and focus rings remain visible against the dark background.",
      },
    ],
    result: [
      "IronPulse is live as a polished frontend showcase with working routes, responsive layouts and optimized imagery.",
      "It is not presented as a full-stack app. The honest next step is wiring the contact form to an Express API with validation and email delivery — the same pattern used on this portfolio.",
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Full-stack",
  "Frontend",
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

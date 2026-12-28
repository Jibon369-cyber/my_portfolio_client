export type PostSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: { language: string; code: string };
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  displayDate: string;
  readingTime: string;
  tags: string[];
  intro: string;
  takeaways: string[];
  sections: PostSection[];
};

export const posts: Post[] = [
  {
    slug: "better-auth-nextjs-route-protection",
    title: "Protecting Next.js routes with Better Auth without redirect loops",
    excerpt:
      "A hard refresh should not log you out. Here is the loading-state pattern I use to protect Next.js dashboards with Better Auth.",
    date: "2026-01-18",
    displayDate: "18 Jan 2026",
    readingTime: "5 min read",
    tags: ["Next.js", "Better Auth", "Auth"],
    intro:
      "The first version of my MentorLagbe dashboard had a classic bug: a signed-in user refreshed the page and was sent back to sign-in. The session was valid. The redirect was my fault. This is the pattern that fixed it.",
    takeaways: [
      "null user does not mean logged out while the session is still loading",
      "Track which identity has finished loading, not just a boolean",
      "Client guards are UX; the API must enforce roles on every request",
    ],
    sections: [
      {
        heading: "The bug: null user is not the same as signed out",
        paragraphs: [
          "The dashboard layout redirected as soon as the user object was null. On a client-side navigation, that was fine: the user was already in memory. On a hard refresh, the session cookie still had to be read and the database user still had to be fetched. For a few hundred milliseconds, null meant unknown — not signed out.",
          "The fix is not a longer timeout. It is an explicit loading state that knows which session has finished loading.",
        ],
      },
      {
        heading: "Separate session loading from user loading",
        paragraphs: [
          "Better Auth exposes the session state. The application also fetches the database user because the session does not contain the role, plan or profile fields. Those are two different async steps, so the layout has to wait for both.",
          "I track the email that the database user was loaded for. Until that email matches the current session email, the context is still loading.",
        ],
        code: {
          language: "ts",
          code: `const { data: session, isPending } = authClient.useSession();
const [user, setUser] = useState<User | null>(null);
const [loadedFor, setLoadedFor] = useState<string | null>(null);

const email = session?.user?.email ?? null;
const loading = isPending || loadedFor !== email;`,
        },
      },
      {
        heading: "Wait before redirecting",
        paragraphs: [
          "The dashboard layout returns a loader while loading is true. Only after the session and database user are both resolved does it decide whether to redirect. A wrong-role URL is redirected to the correct dashboard, not to sign-in.",
        ],
        code: {
          language: "tsx",
          code: `useEffect(() => {
  if (loading) return;

  if (!user) {
    router.replace("/sign-in");
    return;
  }

  if (wrongSection) {
    router.replace(\`/dashboard/\${user.role}\`);
  }
}, [loading, user, wrongSection, router]);`,
        },
      },
      {
        heading: "Enforce the role on the server",
        paragraphs: [
          "A client-side guard is a user experience feature. It stops a student from seeing an empty tutor screen, but it does not stop a crafted request. Every protected Express route verifies the JWT, loads the user and checks the role before touching data.",
          "On the client I keep the JWT in memory and attach it through one api() helper. On the server I reject missing tokens, expired tokens and role mismatches with distinct status codes. That separation is what makes the dashboard trustworthy.",
        ],
        bullets: [
          "Client: hide the wrong UI and redirect for a better experience",
          "Server: verify the token and role before any read or write",
          "Never trust a role sent in the request body",
        ],
      },
      {
        heading: "The checklist I use now",
        bullets: [
          "Does the layout distinguish loading from signed-out?",
          "Does a hard refresh preserve the session?",
          "Does a wrong-role URL redirect to the correct dashboard?",
          "Does the API reject a request with no token, even if the UI would never send one?",
          "Is the token stored somewhere an XSS bug cannot read easily?",
        ],
      },
    ],
  },
  {
    slug: "mongodb-schema-two-sided-marketplace",
    title: "Designing MongoDB schemas for a two-sided marketplace",
    excerpt:
      "Users, tuitions, applications, reviews and payments: when to embed, when to reference, and which indexes keep the screens fast.",
    date: "2026-02-06",
    displayDate: "6 Feb 2026",
    readingTime: "7 min read",
    tags: ["MongoDB", "Data modelling", "Backend"],
    intro:
      "MentorLagbe has three roles and five core collections. The schema decisions that mattered were not about MongoDB trivia — they were about which screen has to be fast and which rule must never be violated.",
    takeaways: [
      "Start from access patterns, not from a normalized diagram",
      "Reference data that changes independently; embed data that is read together and bounded",
      "Put indexes on the exact fields your filters and sorts use",
      "Keep payment state and role checks on the server",
    ],
    sections: [
      {
        heading: "Start with the screens",
        paragraphs: [
          "The public browse page filters by subject, class level, mode and budget, then sorts by recency. The student dashboard reads a user's applications. The tutor dashboard reads applicants across that tutor's tuitions. The admin queue reads tuitions by status.",
          "Those four access patterns decide most of the schema. A collection diagram that ignores them tends to produce elegant data that requires three round trips per card.",
        ],
      },
      {
        heading: "The five collections",
        bullets: [
          "users — identity, role, plan, profile fields, timestamps",
          "tuitions — tutorId, subject, classLevel, mode, budget, status, schedule",
          "applications — tuitionId, studentId, phone, schedule, status, timestamps",
          "reviews — tuitionId, studentId, rating, comment, createdAt",
          "payments — userId, stripeSessionId, plan, amount, status, verifiedAt",
        ],
        paragraphs: [
          "Applications reference both the tuition and the student. They are written often and read from two different dashboards, so a reference keeps the document small and lets each side query by its own id. Reviews are similar: one review per accepted application, read with the tuition detail.",
        ],
      },
      {
        heading: "Embed what is bounded, reference what is not",
        paragraphs: [
          "A tuition's schedule is a small, bounded array that is always read with the tuition. Embedding it is reasonable. Applicants are unbounded: a popular tuition can receive hundreds over time. That belongs in its own collection.",
          "The same rule applies to notifications. A notification document references the user and the action target. It is not an array inside the user document, because the array would grow forever and every profile read would carry it.",
        ],
        code: {
          language: "js",
          code: `// A tuition document: bounded data embedded
{
  _id: ObjectId("..."),
  tutorId: ObjectId("..."),
  title: "HSC Physics — Uttara",
  subject: "Physics",
  classLevel: "HSC",
  mode: "home",
  budget: 6000,
  status: "approved",
  schedule: [
    { day: "Sun", start: "17:00", end: "18:30" },
    { day: "Tue", start: "17:00", end: "18:30" }
  ],
  createdAt: ISODate("...")
}`,
        },
      },
      {
        heading: "Indexes follow the filters",
        paragraphs: [
          "The browse query is the hot path. It filters on status and subject, sometimes classLevel and mode, and sorts by createdAt. A compound index that starts with the equality fields and ends with the sort field keeps that query predictable.",
          "Applications need a unique compound index on tuitionId + studentId to stop duplicate applications at the database level, not only in the UI. Payments need a unique index on stripeSessionId so a retried verification cannot create a second record.",
        ],
        code: {
          language: "js",
          code: `await tuitions.createIndex({
  status: 1,
  subject: 1,
  classLevel: 1,
  mode: 1,
  createdAt: -1,
});

await applications.createIndex(
  { tuitionId: 1, studentId: 1 },
  { unique: true },
);

await payments.createIndex(
  { stripeSessionId: 1 },
  { unique: true },
);`,
        },
      },
      {
        heading: "Rules belong on the server",
        paragraphs: [
          "The UI can hide an admin button, but the API must still reject a student calling the admin endpoint. The same applies to a free tutor's third listing and a student applying twice. Those are business rules, and they belong next to the data write.",
          "For payments, the server verifies the Stripe session before writing a payment or upgrading a plan. A client-provided paid flag is never trusted. A unique index makes the verification idempotent when the success page mounts twice.",
        ],
      },
      {
        heading: "What I would change next",
        bullets: [
          "Add a Stripe webhook so a plan upgrades even if the user closes the tab",
          "Add cursor pagination to the admin queue before it grows",
          "Add integration tests around the duplicate-application and payment indexes",
          "Measure the browse query with explain() once there is real data",
        ],
      },
    ],
  },
  {
    slug: "nextjs-lighthouse-90-portfolio",
    title: "How I ship a Next.js portfolio that scores 90+ on Lighthouse",
    excerpt:
      "The performance budget behind this site: optimized images, two fonts, minimal client JavaScript, and a contact form that does not ship a UI library.",
    date: "2026-03-02",
    displayDate: "2 Mar 2026",
    readingTime: "6 min read",
    tags: ["Next.js", "Performance", "SEO"],
    intro:
      "A portfolio is a live sample of how you build. If it takes four seconds to load, the case studies do not matter. This is the budget I use to keep the site fast without making it look like a text document.",
    takeaways: [
      "Optimize the largest image before touching anything else",
      "Keep interactive components small and leaf-level",
      "Two fonts is a design constraint and a performance decision",
      "Accessibility and SEO are part of the same pass, not a later phase",
    ],
    sections: [
      {
        heading: "Measure the real entry point",
        paragraphs: [
          "I run Lighthouse on a production build, not the dev server, with mobile emulation and a cold cache. The home page is the entry point. If the hero image or the font loading is slow, everything after it feels slow too.",
          "The first fix is almost always the largest contentful paint: the hero image. In Next.js, that means next/image with explicit sizes, a priority flag only for the hero, and a modern format. Everything below the fold stays lazy.",
        ],
        code: {
          language: "tsx",
          code: `<Image
  src={headshot}
  alt="Portrait of Al Amin Hossain Jibon"
  priority
  sizes="(max-width: 768px) 90vw, 420px"
  className="h-full w-full object-cover"
/>`,
        },
      },
      {
        heading: "Keep client JavaScript at the leaves",
        paragraphs: [
          "Most of this site is a Server Component. The interactive parts are small: the theme toggle, the mobile menu, the project filter and the contact form. The header is a client component, but it does not import the page content or a component library.",
          "The contact form uses native inputs and a single fetch call. It does not ship a form library or a validation schema to the browser for a three-field form. Server-side validation is still the authority.",
        ],
        bullets: [
          "Server Components by default",
          "Client components only where state or browser APIs are needed",
          "No animation library for a few CSS transitions",
          "Native details/summary for the FAQ",
        ],
      },
      {
        heading: "Two fonts, subset, and display swap",
        paragraphs: [
          "The design uses Geist Sans and Geist Mono. That is the whole type system: one for reading, one for labels and code. next/font self-hosts the files, subsets them and removes the network request to a third-party font host.",
          "A third decorative font would add weight and another thing to load. Restraint is part of the visual language.",
        ],
        code: {
          language: "tsx",
          code: `const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});`,
        },
      },
      {
        heading: "SEO is metadata, structure and speed",
        paragraphs: [
          "Every page exports a title and description. The root layout sets metadataBase, Open Graph and Twitter cards. Project and blog pages generate their own metadata from the same data that renders the page, so they cannot drift.",
          "Semantic HTML does the rest: one h1 per page, sections with headings, a skip link, descriptive alt text, and JSON-LD for the person, projects and articles. A sitemap and robots file are generated from the same content source.",
        ],
        bullets: [
          "Unique title and description per route",
          "Open Graph image generated with next/og",
          "Canonical URL from NEXT_PUBLIC_SITE_URL",
          "Person, CreativeWork and BlogPosting JSON-LD",
          "sitemap.ts and robots.ts generated at build time",
        ],
      },
      {
        heading: "The accessibility pass is not optional",
        paragraphs: [
          "Keyboard navigation, visible focus rings, contrast and reduced motion are part of the definition of done. I test the mobile menu with the keyboard, check that the theme toggle has a label, and make sure the contact form errors are announced next to the field.",
          "A portfolio that claims to care about quality but fails a keyboard tab order is not convincing. The audit is part of the build, not a launch-week surprise.",
        ],
      },
      {
        heading: "My launch checklist",
        bullets: [
          "Production build, mobile Lighthouse, cold cache",
          "Every image has width/height or fill with a sized parent",
          "No layout shift from fonts or images",
          "Keyboard-only pass through the header, cards and form",
          "OG preview checked in a real social card debugger",
          "Sitemap submitted, canonical URLs correct",
          "Contact form tested with success, validation and server failure",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

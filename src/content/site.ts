export const siteConfig = {
  name: "Al Amin Hossain Jibon",
  shortName: "Jibon",
  initials: "AJ",
  role: "Full-Stack Developer",
  email: "ahjibon466@gmail.com",
  phoneDisplay: "+880 1746 740696",
  whatsappNumber: "8801746740696",
  whatsappMessage:
    "Hi Jibon, I saw your portfolio and would like to talk about a project.",
  location: "Chittagong, Bangladesh",
  timezone: "UTC+6",
  availability: "Available for remote work",
  jobSearch:
    "Seeking a remote junior full-stack developer role; also open to contract work and select freelance projects.",
  responseTime: "Replies within 24 hours",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alaminjibon.dev",
  resumePath: "/resume/Alamin-Hossain-Jibon-Resume.pdf",
  description:
    "Remote junior full-stack developer building fast, secure web apps with Next.js, Node.js, Express and MongoDB. Open to full-time roles, contract work and select freelance projects.",
  shortBio:
    "I build production-style web apps end to end: responsive React interfaces, typed Next.js applications, Express APIs, MongoDB data models and authentication that holds up.",
  socials: {
    github: {
      label: "GitHub",
      handle: "@Jibon369-cyber",
      href: "https://github.com/Jibon369-cyber",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "alamin-hossain-jibon",
      href: "https://www.linkedin.com/in/alamin-hossain-jibon-857304435",
    },
    x: {
      label: "X",
      handle: "@AHJibon331730",
      href: "https://x.com/AHJibon331730",
    },
    whatsapp: {
      label: "WhatsApp",
      handle: "+880 1746 740696",
      href: "https://wa.me/8801746740696?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20project.",
    },
  },
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;

export const navLinks = [
  { href: "/projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Notes" },
  { href: "/contact", label: "Contact" },
] as const;

export const socialLinks = [
  siteConfig.socials.github,
  siteConfig.socials.linkedin,
  siteConfig.socials.x,
  siteConfig.socials.whatsapp,
] as const;

export const availabilityFacts = [
  { label: "Based in", value: "Chittagong, Bangladesh" },
  { label: "Time zone", value: "UTC+6" },
  { label: "Overlap", value: "EU afternoons · US East evenings" },
  { label: "Working hours", value: "10:00–19:00, Sun–Thu" },
  { label: "English", value: "Professional working proficiency" },
  { label: "Reply time", value: "Within 24 hours" },
] as const;

export const trustStats = [
  { value: "4", label: "Live products", detail: "Shipped and demoable" },
  { value: "3", label: "Role types", detail: "Student, tutor, admin" },
  { value: "UTC+6", label: "Bangladesh time", detail: "Remote-ready overlap" },
  { value: "24h", label: "Reply time", detail: "Clear async updates" },
] as const;

export const workPrinciples = [
  {
    title: "Async-first updates",
    body: "A short written update every two working days: what moved, what is blocked, what is next. No status meetings needed.",
  },
  {
    title: "Deadlines respected",
    body: "Scope is agreed in writing before work starts. If something threatens the date, you hear it early — not on launch day.",
  },
  {
    title: "Clear written communication",
    body: "Plain English, screenshots and loom-style walkthroughs. I document decisions so the next developer is not guessing.",
  },
  {
    title: "Security-minded by default",
    body: "Secrets stay in environment variables, validation happens on the server, and protected routes are enforced in the API — not just the UI.",
  },
] as const;

export const remoteTools = [
  "GitHub",
  "Slack",
  "Notion",
  "Trello",
  "Jira",
  "Zoom",
  "Google Meet",
  "Postman",
] as const;

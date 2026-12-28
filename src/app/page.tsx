import { AboutSection } from "@/components/home/about-section";
import { ContactCta } from "@/components/home/contact-cta";
import { ExperienceSection } from "@/components/home/experience-section";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { SkillsSection } from "@/components/home/skills-section";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    image: `${siteConfig.url}/portrait.webp`,
    jobTitle: "Full-Stack Developer",
    email: `mailto:${siteConfig.email}`,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chittagong",
      addressCountry: "BD",
    },
    sameAs: [
      siteConfig.socials.github.href,
      siteConfig.socials.linkedin.href,
      siteConfig.socials.x.href,
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: { "@type": "City", name: "Chittagong" },
      skills: "Next.js, Node.js, Express, MongoDB, TypeScript",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjects />
      <ServicesSection />
      <ProcessSection />
      <ExperienceSection />
      <FaqSection />
      <ContactCta />
    </>
  );
}

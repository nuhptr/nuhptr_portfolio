import type { AboutProfile, ExperienceEntry } from "@models/profile/profile";

/**
 * Authoritative fallback About profile derived from Adi Nugraha Putra's resume.
 */
export const RESUME_FALLBACK_ABOUT: AboutProfile = {
  fullName: "Adi Nugraha Putra",
  headline:
    "Senior Product & UI/UX Designer based in Jakarta, focused on crafting scalable design systems and digital products.",
  location: "Jakarta, Indonesia",
  experienceYears: "6+ Years",
  bioParagraphs: [
    "Product Designer and UI/UX Specialist with 6+ years of experience delivering high-impact digital products across fintech, AI platforms, and multi-sided marketplaces.",
    "Focused on reducing user drop-off rates, architecting scalable multi-brand design systems, and streamlining product-to-engineering handoffs for distributed global teams.",
    "Committed to editorial clarity, measurable business outcomes, and mentoring the next generation of designers across international design communities.",
  ],
  education: "Diploma degree of Computer Science · Uxcel, Lab.thethinker.design",
  languages: "English (Business), Indonesia (Native)",
  skillGroups: [
    {
      title: "Core Skills",
      items: [
        "Product Design",
        "UI/UX Design",
        "Design Systems",
        "User Research",
        "Prototyping",
      ],
    },
    {
      title: "Secondary Skills",
      items: [
        "Art Direction",
        "Brand Identity",
        "Pitch Decks",
        "Design Mentoring",
        "Frontend Engineering",
      ],
    },
    {
      title: "Tools",
      items: ["Figma", "Framer", "Linear", "Notion", "Astro & TypeScript", "Sanity CMS"],
    },
  ],
  certifications: [
    "UI, UX, UIUX & Product Designer Certification by Uxcel",
    "Design Mentor at Uxcel & The Design Thinker",
    "User Experience Fundamentals by Udemy",
  ],
};

/**
 * Authoritative fallback career history derived from Adi Nugraha Putra's resume.
 */
export const RESUME_FALLBACK_EXPERIENCES: ExperienceEntry[] = [
  {
    identifier: "experience-muamalat-bank",
    role: "Senior Product Designer",
    company: "Muamalat Bank App",
    location: "Jakarta, Indonesia",
    period: "May – Aug 2026",
    employmentType: "Contract",
    summary:
      "Redesigned core Islamic mobile banking journeys and scalable UI foundations to simplify everyday transactions.",
  },
  {
    identifier: "experience-big-browser",
    role: "Senior Product Designer",
    company: "Big Browser",
    location: "Paris, France",
    period: "Jan – May 2026",
    employmentType: "Remote",
    summary:
      "Led product UX and desktop interaction patterns for a next-generation browser workspace.",
  },
  {
    identifier: "experience-design-elite",
    role: "Senior Product & UI/UX Designer",
    company: "DesignElite",
    location: "London / Paris",
    period: "Jun 2025 – Feb 2026",
    employmentType: "Remote",
    summary:
      "Partnered with European founders to ship SaaS dashboards, design systems, and investor-ready product narratives.",
  },
  {
    identifier: "experience-the-design-thinker",
    role: "Lead Product Designer & Mentor",
    company: "The Design Thinker",
    location: "Remote",
    period: "Jul 2024 – Dec 2026",
    employmentType: "Part-Time",
    summary:
      "Guided design teams on systems thinking, UX critiques, and structured case study execution.",
  },
  {
    identifier: "experience-wings-multibrand",
    role: "Design Systems Specialist",
    company: "Wings Multibrand Design System",
    location: "Jakarta, Indonesia",
    period: "Nov – Dec 2025",
    employmentType: "Contract",
    summary:
      "Architected token-driven multi-brand component libraries to accelerate cross-product engineering handoffs.",
  },
  {
    identifier: "experience-komo-ai",
    role: "Senior Product Designer",
    company: "Komo AI",
    location: "New York, USA",
    period: "Nov – Dec 2025",
    employmentType: "Contract",
    summary:
      "Crafted AI-native search and synthesis interfaces focused on rapid clarity and low cognitive friction.",
  },
  {
    identifier: "experience-growbutter",
    role: "Product Designer",
    company: "Growbutter",
    location: "France",
    period: "Jul 2024 – Aug 2025",
    employmentType: "Remote",
    summary:
      "Improved onboarding activation and core workflow usability across growth-stage SaaS modules.",
  },
  {
    identifier: "experience-uxcel-mentor",
    role: "Community Design Mentor",
    company: "Uxcel",
    location: "Global / Remote",
    period: "Dec 2024 – Now",
    employmentType: "Mentorship",
    summary:
      "Mentoring UI/UX and Product Designers globally on portfolio craft, system architecture, and career readiness.",
  },
];

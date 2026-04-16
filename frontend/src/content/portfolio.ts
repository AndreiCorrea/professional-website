import type { PortfolioContent } from "@/types/portfolio";

export const portfolioContent: PortfolioContent = {
  name: "Andrei Correa Lemos",
  role: "Java Backend Software Developer",
  location: "Sao Leopoldo, RS, Brazil",
  heroIntro: "Enterprise-grade delivery with a builder's edge.",
  heroSummary:
    "I design backend systems, integrations, and internal platforms that reduce operational drag. My foundation is Java, Spring Boot, and SQL, shaped by years of owning features from requirements through release.",
  about: [
    "My work sits at the intersection of business-critical software and practical execution. At Rech Informatica, I contributed across accounting, finance, and contract management flows, helping turn operational requirements into maintainable software.",
    "What sets my profile apart is range without unnecessary complexity: backend engineering, API integration, process automation, agile delivery, and module-level ownership. I am also actively sharpening AI-assisted development workflows to build faster without losing technical rigor.",
  ],
  metrics: [
    { label: "Core stack", value: "Java, Spring Boot, SQL" },
    { label: "Languages", value: "Portuguese, English, German" },
  ],
  nav: [
    { href: "#about", label: "About" },
    { href: "#journey", label: "Journey" },
    { href: "#strengths", label: "Strengths" },
    { href: "#work", label: "Work" },
    { href: "#contact", label: "Contact" },
  ],
  links: [
    {
      href: "mailto:andreicorrealemos@gmail.com",
      label: "Email",
      value: "andreicorrealemos@gmail.com",
      accent: "yellow",
    },
    {
      href: "tel:+5551999170215",
      label: "Phone",
      value: "+55 51 99917 0215",
      accent: "blue",
    },
    {
      href: "https://github.com/AndreiCorrea",
      label: "GitHub",
      value: "github.com/AndreiCorrea",
      accent: "purple",
    },
    {
      href: "https://linkedin.com/in/andrei-correa-lemos/",
      label: "LinkedIn",
      value: "linkedin.com/in/andrei-correa-lemos",
      accent: "blue",
    },
  ],
  timeline: [
    {
      period: "Jan 2018 - Apr 2024",
      title: "Software Developer",
      organization: "Rech Informatica LTDA",
      body:
        "Contributed to ERP systems used across accounting, finance, and contract management, with direct involvement in feature planning, development, release coordination, and long-term maintenance.",
      achievements: [
        "Built Java-based modules for enterprise workflows with a focus on reliability and operational clarity.",
        "Developed process automation and external API integrations to reduce manual handling.",
        "Led the contract management module technically, coordinating quality, maintenance, and related delivery work.",
      ],
    },
    {
      period: "2024 - Present",
      title: "Next chapter",
      organization: "Continued engineering growth",
      body:
        "Expanding deeper into modern product engineering, AI-assisted development, and sharper portfolio positioning while building on a strong backend and enterprise foundation.",
      achievements: [
        "Studying Systems Analysis and Development at Unisinos with expected graduation in 2027.",
        "Continuing German studies at Goethe-Institut Brasilien with expected A2 completion in June 2026.",
        "Training in agentic AI development workflows through the AI Coder: Agentic Engineer course.",
      ],
    },
    {
      period: "2014 - 2018",
      title: "Technical foundation",
      organization: "Fundacao Liberato / Electronics Technical Degree",
      body:
        "Built early technical discipline through electronics training and an accessibility-focused Android project aimed at real-world usability.",
      achievements: [
        "Developed an Android application for visually impaired public transport users.",
        "Implemented geolocation and audio feedback to support navigation.",
        "Grounded product thinking in accessibility and practical user needs.",
      ],
    },
  ],
  highlights: [
    {
      title: "Backend systems with business context",
      description:
        "Strong grounding in Java, Spring Boot, SQL, and the realities of enterprise software that must support finance, contracts, and operational workflows.",
    },
    {
      title: "Integrations and automation",
      description:
        "Experience designing API-connected processes that remove manual effort, improve reliability, and help teams move faster with less friction.",
    },
    {
      title: "Delivery ownership",
      description:
        "Comfortable moving from requirements gathering into implementation and coordinated delivery, especially in environments where software and operations are tightly linked.",
    },
    {
      title: "Modern engineering leverage",
      description:
        "Growing capability in AI-assisted development and contemporary tooling to accelerate implementation while keeping the output grounded and maintainable.",
    },
  ],
  projects: [
    {
      title: "Contract Management Module",
      description:
        "Designed and delivered a contract management module covering deadlines, billing, and documentation across the full implementation lifecycle.",
      outcomes: [
        "Improved control over contracts and supporting documentation.",
        "Reduced operational errors through clearer workflow handling.",
      ],
    },
    {
      title: "Online Bank Payment Remittance",
      description:
        "Built a Java-based remittance flow integrated with major bank APIs to automate financial operations that were previously more manual and error-prone.",
      outcomes: [
        "Reduced manual effort and processing time.",
        "Increased reliability in financial remittance operations.",
      ],
    },
    {
      title: "Accessibility System for Public Transport",
      description:
        "Created an Android application for visually impaired users with geolocation and audio feedback to make navigation more accessible in real-world transit contexts.",
      outcomes: [
        "Focused on accessibility as a practical product requirement.",
        "Delivered a solution grounded in everyday usability rather than theory.",
      ],
    },
  ],
  languages: ["Portuguese (Native)", "English (C1)", "German (A2 in progress)"],
};

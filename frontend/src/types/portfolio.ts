export type NavItem = {
  href: string;
  label: string;
};

export type HeroMetric = {
  label: string;
  value: string;
};

export type SocialLink = {
  href: string;
  label: string;
  value: string;
  accent: "yellow" | "blue" | "purple";
};

export type TimelineEntry = {
  period: string;
  title: string;
  organization: string;
  body: string;
  achievements: string[];
};

export type HighlightCard = {
  title: string;
  description: string;
};

export type ProjectCard = {
  title: string;
  description: string;
  outcomes: string[];
};

export type PortfolioContent = {
  name: string;
  role: string;
  location: string;
  heroIntro: string;
  heroSummary: string;
  about: string[];
  metrics: HeroMetric[];
  nav: NavItem[];
  links: SocialLink[];
  timeline: TimelineEntry[];
  highlights: HighlightCard[];
  projects: ProjectCard[];
  languages: string[];
};

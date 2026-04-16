"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { portfolioContent } from "@/content/portfolio";

const accentClasses = {
  yellow: "border-[color:var(--accent-yellow)]/40 bg-[color:var(--accent-yellow)]/10 text-[color:var(--accent-yellow)]",
  blue: "border-[color:var(--accent-blue)]/40 bg-[color:var(--accent-blue)]/10 text-[color:var(--accent-blue)]",
  purple: "border-[color:var(--accent-purple)]/40 bg-[color:var(--accent-purple)]/10 text-[color:var(--accent-purple)]",
};

const iconMap = {
  Email: Mail,
  Phone: Phone,
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
} as const;

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.36em] text-white/55">
      <span className="h-px w-8 bg-[color:var(--accent-yellow)]" />
      {children}
    </div>
  );
}

export function PortfolioPage() {
  return (
    <main className="relative overflow-hidden bg-[color:var(--surface-950)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(32,157,215,0.24),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(236,173,10,0.15),_transparent_24%),radial-gradient(circle_at_70%_60%,_rgba(117,57,145,0.2),_transparent_30%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-14 pt-6 sm:px-8 lg:px-12">
        <header className="sticky top-4 z-30 mb-10 rounded-full border border-white/10 bg-white/6 px-4 py-3 shadow-[0_18px_80px_rgba(2,6,23,0.28)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-[family:var(--font-cormorant)] text-lg italic text-[color:var(--accent-yellow)]">
                <span className="rounded-full border border-[color:var(--accent-yellow)]/30 bg-[color:var(--accent-yellow)]/10 px-3 py-1 shadow-[0_0_30px_rgba(236,173,10,0.15)]">
                  {portfolioContent.name}
                </span>
              </p>
              <p className="text-sm text-white/50">{portfolioContent.role}</p>
            </div>
            <nav aria-label="Section navigation" className="flex flex-wrap gap-2">
              {portfolioContent.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-white/10 px-3 py-2 text-sm text-white/72 transition hover:border-[color:var(--accent-blue)]/60 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section className="grid items-end gap-10 pb-18 pt-6 lg:grid-cols-[1.35fr_0.9fr] lg:pb-24">
          <Reveal>
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.45em] text-[color:var(--accent-yellow)]">
                {portfolioContent.heroIntro}
              </p>
              <h1 className="max-w-4xl font-[family:var(--font-cormorant)] text-5xl leading-none text-white sm:text-6xl lg:text-8xl">
                Building the systems behind serious operations.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
                {portfolioContent.heroSummary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent-purple)] px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-[#8f49b3]"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/AndreiCorrea"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 px-6 py-3 text-sm font-semibold text-white/88 transition hover:border-[color:var(--accent-yellow)]/60 hover:text-white"
                >
                  View GitHub
                  <FaGithub className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-6 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    Based in
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {portfolioContent.location}
                  </p>
                </div>
                <div className="relative h-24 w-20 overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
                  <Image
                    src="/photo.jpg"
                    alt="Portrait of Andrei Correa Lemos"
                    fill
                    sizes="80px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="rounded-full border border-[color:var(--accent-yellow)]/35 px-3 py-1 text-xs uppercase tracking-[0.28em] text-[color:var(--accent-yellow)]">
                  Available
                </div>
                <p className="text-right text-xs uppercase tracking-[0.24em] text-white/42">
                  Java backend focus
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {portfolioContent.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-3xl border border-white/8 bg-black/18 p-4"
                  >
                    <p className="text-sm text-white/46">{metric.label}</p>
                    <p className="mt-3 text-lg font-semibold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section
          id="about"
          className="grid gap-8 border-t border-white/10 py-16 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionEyebrow>About Me</SectionEyebrow>
              <h2 className="max-w-lg font-[family:var(--font-cormorant)] text-4xl leading-tight text-white sm:text-5xl">
                Enterprise software experience, sharpened into a stronger engineering brand.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-8 text-white/72">
              {portfolioContent.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="journey" className="border-t border-white/10 py-16">
          <Reveal>
            <SectionEyebrow>Career Journey</SectionEyebrow>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-3xl font-[family:var(--font-cormorant)] text-4xl leading-tight text-white sm:text-5xl">
                A timeline shaped by enterprise delivery, technical ownership, and steady expansion.
              </h2>
              <p className="max-w-xl text-base leading-7 text-white/58">
                From technical foundations in electronics to leading module-level work in business-critical software, each step reflects practical engineering depth rather than inflated titles.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6">
            {portfolioContent.timeline.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 0.08}>
                <article className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:grid-cols-[16rem_1fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--accent-blue)]">
                      {entry.period}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold text-white">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-white/55">{entry.organization}</p>
                  </div>
                  <div>
                    <p className="text-base leading-7 text-white/70">{entry.body}</p>
                    <ul className="mt-5 grid gap-3">
                      {entry.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="rounded-2xl border border-white/8 bg-black/18 px-4 py-3 text-sm leading-6 text-white/72"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="strengths" className="border-t border-white/10 py-16">
          <Reveal>
            <SectionEyebrow>Strengths</SectionEyebrow>
            <h2 className="max-w-3xl font-[family:var(--font-cormorant)] text-4xl leading-tight text-white sm:text-5xl">
              The combination that makes me effective in enterprise environments.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {portfolioContent.highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="group rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 transition hover:border-[color:var(--accent-purple)]/55 hover:bg-[linear-gradient(180deg,rgba(117,57,145,0.18),rgba(255,255,255,0.05))]">
                  <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--accent-yellow)]">
                    Capability {index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-white/68">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="border-t border-white/10 py-16">
          <Reveal>
            <SectionEyebrow>Selected Work</SectionEyebrow>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <h2 className="max-w-3xl font-[family:var(--font-cormorant)] text-4xl leading-tight text-white sm:text-5xl">
                Projects that show practical impact, not portfolio theater.
              </h2>
              <div className="flex flex-wrap gap-2">
                {portfolioContent.languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-full border border-white/12 px-4 py-2 text-sm text-white/65"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {portfolioContent.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <article className="h-full rounded-[2rem] border border-white/10 bg-black/20 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.2)]">
                  <div className="flex items-center justify-between">
                    <h3 className="max-w-xs text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-[color:var(--accent-blue)]" />
                  </div>
                  <p className="mt-4 text-base leading-7 text-white/68">
                    {project.description}
                  </p>
                  <ul className="mt-6 grid gap-3">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-white/72"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-16">
          <Reveal>
            <SectionEyebrow>Contact</SectionEyebrow>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
              <div>
                <h2 className="max-w-2xl font-[family:var(--font-cormorant)] text-4xl leading-tight text-white sm:text-5xl">
                  Ready to contribute to products that need reliability, pace, and technical judgment.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/66">
                  I am strongest where engineering meets operational reality: backend systems, integrations, and software delivery that has to hold up under real use.
                </p>
                <div className="mt-8 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white/75">
                  <MapPin className="h-5 w-5 text-[color:var(--accent-yellow)]" />
                  {portfolioContent.location}
                </div>
              </div>

              <div className="grid gap-4">
                {portfolioContent.links.map((link) => {
                  const Icon = iconMap[link.label as keyof typeof iconMap];
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 transition hover:border-white/18 hover:translate-x-[2px]"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`rounded-2xl border px-3 py-3 ${accentClasses[link.accent]}`}
                        >
                          {Icon ? <Icon className="h-5 w-5" /> : null}
                        </div>
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-white/42">
                            {link.label}
                          </p>
                          <p className="mt-1 text-base text-white/82">{link.value}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-white/45 transition group-hover:text-white" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}

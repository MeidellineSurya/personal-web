"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import FadeIn from "./FadeIn";

type Entry = {
  when: string;
  role: string;
  org: string;
  points?: string[];
  tags?: string[];
  links?: { label: string; href: string }[];
};

/** Most recent end date first (later start first on a tie). Lines come from the resume, from Mei, or from
 * the project's own GitHub README. */
const ENTRIES: Entry[] = [
  {
    when: "graduated Dec 2026",
    role: "BSc, Computing and Software Systems",
    org: "University of Melbourne",
    points: [
      "Graduated with a first-class (H1) average, the first in my family to finish university.",
      "H1 in Database Systems, Artificial Intelligence, and Software Modelling and Design.",
    ],
  },
  {
    when: "Jul 2026 – Nov 2026",
    role: "Software Developer & Team Member",
    org: "MPowered · capstone for Musculoskeletal Health Australia",
    points: [
      "Shipped 11 features and fixes (120+ commits) to a cross-platform health app in a 6-person team over 6 Agile sprints, and reviewed 7 teammates' pull requests.",
      "Changed the health-profile unlock from a full 5/5 week to the first assessment, after finding it shut out users mid-flare who needed it most.",
      "Wrote Gherkin-style specs that exposed gaps before merge, added an automated WCAG AA contrast test across 29 colour pairings, and closed a privilege-escalation bug in delegated patient-data access.",
    ],
    tags: ["React Native", "TypeScript", "Supabase", "WCAG"],
  },
  {
    when: "Sep 2026",
    role: "Hackathon builds",
    org: "University hackathons · two team projects",
    points: [
      "DropBy: a location-based deal app. Businesses publish timed Drops; people see their rarity from afar, reveal the offer up close, and team up as a squad to redeem it. Real-time API on PostGIS, Redis and Celery, with an Expo app and a React business dashboard.",
      "ClientPulse: warns marketing agencies before a retainer client leaves, from Gmail, Calendar and invoice behaviour. Deterministic scoring against each account's own baseline; AI writes the explanation but never makes the call, and Gmail access is metadata-only.",
    ],
    tags: ["FastAPI", "PostGIS", "Redis", "React", "Supabase", "Groq"],
    links: [
      { label: "DropBy on GitHub", href: "https://github.com/MeidellineSurya/DropBy" },
      { label: "ClientPulse on GitHub", href: "https://github.com/MeidellineSurya/ClientPulse" },
    ],
  },
  {
    when: "Sep 2024 – Aug 2026",
    role: "Corporate Relations Director",
    org: "Indonesian Student Association (PPIA)",
    points: [
      "Led a team of 6 on networking events, alumni networks and communication with business stakeholders.",
    ],
    tags: ["Leadership", "Partnerships", "Events"],
  },
  {
    when: "Mar 2026 – Jun 2026",
    role: "NPO Project Consultant",
    org: "MTech Consulting Club · University of Melbourne",
    points: [
      "Turned an ambiguous non-profit brief into a scoped report and a prioritised roadmap, and presented it to the client's executive team.",
    ],
    tags: ["Scoping", "Roadmapping"],
  },
  {
    when: "Aug 2025 – Jun 2026",
    role: "Student Founder, then Planner & Conductor",
    org: "Enactus Melbourne · ENaccelerator",
    points: [
      "As Student Founder, built and launched VIRA through the accelerator, pitched it to real stakeholders, iterated on their feedback and owned every product decision.",
      "As Planner & Conductor, designed the curriculum, mentored 15 student founders, pitched to venture capitalists and ran networking events.",
    ],
    tags: ["Product", "Pitching", "Mentoring"],
  },
  {
    when: "Dec 2025 – Feb 2026",
    role: "Junior Penetration Tester",
    org: "iLogo · cybersecurity consultancy",
    points: [
      "Tested web applications and APIs for client engagements using Burp Suite, nmap and Metasploit, working against the OWASP Top 10 (injection, broken access control and security misconfiguration).",
      "Wrote risk-rated reports with clear remediation steps, so developers knew what to fix first.",
      "Briefed client teams directly, adjusting depth and language for technical and non-technical readers.",
      "Worked toward and applied the skills from the eJPT (eLearnSecurity Junior Penetration Tester) certification.",
    ],
    tags: ["Burp Suite", "nmap", "Metasploit", "OWASP Top 10"],
  },
];

/** Fills pink once the line's tip, which sits 60% down the screen, reaches it. */
function Dot() {
  const ref = useRef<HTMLSpanElement>(null);
  const reached = useInView(ref, { margin: "100000px 0px -40% 0px" });
  const reduce = useReducedMotion();
  const on = reached || reduce;

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-hot-pink sm:-left-10"
      initial={false}
      animate={{ backgroundColor: on ? "#ff2d8b" : "#fafaf7", scale: on ? 1 : 0.8 }}
      transition={{ duration: 0.3 }}
    />
  );
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section
      id="experience"
      className="grain relative overflow-hidden bg-warm-white px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="font-hand text-3xl text-hot-pink sm:text-4xl">where i&apos;ve been</p>
          <h2
            className="mt-3 font-display font-medium leading-[1.05] text-ink"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            the road <em className="italic">so far</em>
          </h2>
        </FadeIn>

        <ol ref={listRef} className="relative mt-14 pl-8 sm:mt-16 sm:pl-10">
          {/* The track, and the pink fill that grows down it as you scroll */}
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-ink/10" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top bg-hot-pink"
            style={{ scaleY: reduce ? 1 : fill }}
          />

          {ENTRIES.map((e) => (
            <li key={e.role} className="relative pb-14 last:pb-0 sm:pb-16">
              <Dot />
              <FadeIn className="md:grid md:grid-cols-[140px_1fr] md:gap-8 lg:grid-cols-[200px_1fr] lg:gap-10">
                <p className="pt-1 font-body text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55">
                  {e.when}
                </p>
                <div className="mt-2 md:mt-0">
                  <h3 className="font-display text-2xl font-medium leading-tight text-ink sm:text-3xl">
                    {e.role}
                  </h3>
                  <p className="mt-1.5 font-body text-sm text-hot-pink sm:text-base">{e.org}</p>
                  {e.points && (
                    <ul className="mt-4 max-w-2xl space-y-2.5">
                      {e.points.map((p) => {
                        // "Name: …" bullets lead with the project name
                        const [, name, rest] = p.match(/^([A-Z][A-Za-z]+): (.*)$/) ?? [null, null, p];
                        return (
                          <li
                            key={p}
                            className="relative pl-4 font-body text-sm leading-relaxed text-ink/70 before:absolute before:left-0 before:top-[0.6em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-ink/25 sm:text-base"
                          >
                            {name && <span className="font-medium text-ink">{name}: </span>}
                            {rest}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {e.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-ink/20 px-2.5 py-1 font-body text-[11px] text-ink/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {e.links && (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                      {e.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-hover
                          className="border-b border-hot-pink pb-0.5 font-body text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-hot-pink"
                        >
                          {l.label} <span aria-hidden>→</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

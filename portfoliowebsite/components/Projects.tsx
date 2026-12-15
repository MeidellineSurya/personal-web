"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import FadeIn from "./FadeIn";
import viraImg from "@/work-vira.jpg";
import dewbetterImg from "@/work-dewbetter.jpg";
import mpoweredImg from "@/work-mpowered.jpg";

type Project = {
  name: string;
  desc: string;
  url: string;
  stack: string[];
};

/** The three projects shown first, as cards with a screenshot. */
type Featured = Project & {
  /** Role or kind of project, shown above the name. */
  kicker: string;
  /** One measured result, shown under the summary. Only real numbers. */
  proof: string;
  cta: string;
  image: StaticImageData;
  alt: string;
};

const FEATURED: Featured[] = [
  {
    name: "VIRA",
    kicker: "founder",
    desc: "brands post campaigns, creators apply, AI ranks fit over fame",
    url: "https://www.viraesearch.com/",
    stack: ["Next.js", "Supabase", "Groq Llama 70B", "Stripe"],
    proof: "350+ creators · 80 req/s at 19 ms median",
    cta: "visit vira",
    image: viraImg,
    alt: "VIRA's landing page at viraesearch.com, showing AI creator matches",
  },
  {
    name: "DewBetter",
    kicker: "ai",
    desc: "snap a skincare label, get cited flags, let a local agent plan your week",
    url: "https://github.com/MeidellineSurya/DewBetter",
    stack: ["React Native", "FastAPI", "Ollama", "QLoRA"],
    proof: "QLoRA: ingredient F1 0.646 → 0.752 · 692 tests in CI",
    cta: "view on github",
    image: dewbetterImg,
    alt: "DewBetter app screens: ingredient flags, a proposed week, and the agent's step-by-step trace",
  },
  {
    name: "MPowered",
    kicker: "capstone",
    desc: "team capstone for MHA: track pain, prep appointments, loop in carers",
    url: "https://mpowered-demo.expo.app",
    stack: ["React Native", "TypeScript", "Supabase", "WCAG"],
    proof: "120+ commits · closed a privilege-escalation bug",
    cta: "try the demo",
    image: mpoweredImg,
    alt: "MPowered Health demo: landing screen and the first onboarding step",
  },
];

const MORE: Project[] = [
  {
    name: "Security Analyst Copilot",
    desc: "4-tool LLM agent loop, AWS Security Hub, 24hr automated monitoring",
    url: "https://github.com/MeidellineSurya/security-copilot",
    stack: ["FastAPI", "Python", "AWS", "Pinecone", "Groq"],
  },
  {
    name: "SQL Assistant",
    desc: "ask your database anything, with a 3-stage safety pipeline",
    url: "https://github.com/MeidellineSurya/SQL-Assistant",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "Docker"],
  },
  {
    name: "PortfolioLive",
    desc: "live market data, AI news summaries, price alerts",
    url: "https://github.com/MeidellineSurya/portfoliolive",
    stack: ["FastAPI", "Redis", "WebSockets", "Groq", "Next.js"],
  },
  {
    name: "CyberRisk AI",
    desc: "deterministic scoring + LLM explanations for non-technical teams",
    url: "https://github.com/MeidellineSurya/cyber-risk-app",
    stack: ["Next.js", "Supabase", "Groq", "TypeScript"],
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Tilts the card toward the pointer and moves a soft glare with it. Desktop only; off with reduced motion. */
function useTilt(max = 6) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(
      matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  return {
    ref,
    onPointerMove: (e: React.PointerEvent<HTMLAnchorElement>) => {
      const el = ref.current;
      if (!enabled || !el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(1000px) rotateY(${(px - 0.5) * max * 2}deg) rotateX(${(0.5 - py) * max * 2}deg)`;
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    },
    onPointerLeave: () => {
      if (ref.current) ref.current.style.transform = "";
    },
  };
}

function FeaturedCard({ project, number }: { project: Featured; number: string }) {
  const tilt = useTilt();
  return (
    <a
      {...tilt}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-warm-white p-3 transition-[transform,translate] duration-300 ease-out will-change-transform hover:-translate-y-1.5"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-cream">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-5">
        <p className="font-body text-[11px] uppercase tracking-[0.16em] text-hot-pink">
          {number} · {project.kicker}
        </p>
        <h3 className="mt-2 font-display text-[2rem] font-bold leading-tight text-ink">
          {project.name}
        </h3>
        <p className="mt-2 font-body text-sm text-ink/70">{project.desc}</p>
        <p className="mt-3 font-display text-[15px] italic leading-snug text-ink">
          <span className="not-italic text-hot-pink">✦</span> {project.proof}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink/25 bg-cream px-3 py-1 font-body text-[11px] text-ink"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-auto pt-6 font-body text-xs font-medium uppercase tracking-[0.14em] text-ink">
          <span className="underline decoration-hot-pink decoration-[1.5px] underline-offset-4">
            {project.cta}
          </span>{" "}
          <span className="inline-block text-hot-pink transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at var(--gx, 50%) var(--gy, 0%), rgba(255,255,255,0.32), transparent 55%)",
        }}
      />
      <span className="absolute bottom-0 left-0 h-[3px] w-full bg-hot-pink" />
    </a>
  );
}

function ProjectRow({ project, number }: { project: Project; number: string }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="group grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-2 border-b border-ink/15 py-6 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-baseline md:gap-x-8"
    >
      <span className="font-body text-xs tracking-[0.16em] text-hot-pink">{number}</span>
      <h3 className="font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-hot-pink">
        {project.name}
      </h3>
      <div className="col-start-2 md:col-start-auto">
        <p className="font-body text-sm text-ink/70">{project.desc}</p>
        <p className="mt-1 font-body text-xs text-ink/45">{project.stack.join(" · ")}</p>
      </div>
      <span className="col-start-2 whitespace-nowrap font-body text-xs font-medium uppercase tracking-[0.14em] text-ink md:col-start-auto">
        github{" "}
        <span className="inline-block text-hot-pink transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </a>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="grain relative overflow-hidden bg-cream px-6 pb-[100px] pt-[80px] sm:px-10 lg:px-[60px]"
    >
      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-10 flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
            <h2
              className="font-display font-medium leading-[1.05] text-ink"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
            >
              shipped, <em className="italic">not just built</em>
            </h2>
            <p className="max-w-xs text-balance font-body text-sm text-ink/60 xl:pb-3 xl:text-right">
              real products, with the numbers to show for it.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
          {FEATURED.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.1} className="h-full">
              <FeaturedCard project={project} number={num(i)} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <p className="mt-16 border-b border-ink/15 pb-3 font-body text-[11px] uppercase tracking-[0.16em] text-ink/60">
            more projects
          </p>
        </FadeIn>
        <div>
          {MORE.map((project, i) => (
            <FadeIn key={project.name} delay={0.05 * i}>
              <ProjectRow project={project} number={num(FEATURED.length + i)} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

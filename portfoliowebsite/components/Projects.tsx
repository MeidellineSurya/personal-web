"use client";

import FadeIn from "./FadeIn";

type Project = {
  name: string;
  desc: string;
  url: string;
  stack: string[];
  /** One measured result, shown under the summary. Only for projects with real numbers. */
  proof?: string;
};

const VIRA: Project = {
  name: "VIRA",
  desc: "brands post campaigns, creators apply, AI ranks fit over fame",
  url: "https://www.viraesearch.com/",
  stack: ["Next.js", "Supabase", "Groq Llama 70B", "Stripe"],
  proof: "350+ creators · 80 req/s at 19 ms median",
};

const DEWBETTER: Project = {
  name: "DewBetter",
  desc: "snap a skincare label, get cited flags, let a local agent plan your week",
  url: "https://github.com/MeidellineSurya/DewBetter",
  stack: ["React Native", "FastAPI", "Ollama", "QLoRA"],
  proof: "QLoRA: ingredient F1 0.646 → 0.752 · 692 tests in CI",
};

const MPOWERED: Project = {
  name: "MPowered",
  desc: "team capstone for MHA: track pain, prep appointments, loop in carers",
  url: "https://mpowered-demo.expo.app",
  stack: ["React Native", "TypeScript", "Supabase", "WCAG"],
  proof: "120+ commits · closed a privilege-escalation bug",
};

const SECURITY_COPILOT: Project = {
  name: "Security Analyst Copilot",
  desc: "4-tool LLM agent loop, AWS Security Hub, 24hr automated monitoring",
  url: "https://github.com/MeidellineSurya/security-copilot",
  stack: ["FastAPI", "Python", "AWS", "Pinecone", "Groq"],
};

const SQL_ASSISTANT: Project = {
  name: "SQL Assistant",
  desc: "ask your database anything, with a 3-stage safety pipeline",
  url: "https://github.com/MeidellineSurya/SQL-Assistant",
  stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "Docker"],
};

const PORTFOLIO_LIVE: Project = {
  name: "PortfolioLive",
  desc: "live market data, AI news summaries, price alerts",
  url: "https://github.com/MeidellineSurya/portfoliolive",
  stack: ["FastAPI", "Redis", "WebSockets", "Groq", "Next.js"],
};

const CYBERRISK_AI: Project = {
  name: "CyberRisk AI",
  desc: "deterministic scoring + LLM explanations for non-technical teams",
  url: "https://github.com/MeidellineSurya/cyber-risk-app",
  stack: ["Next.js", "Supabase", "Groq", "TypeScript"],
};

function Proof({ text, className }: { text?: string; className: string }) {
  if (!text) return null;
  return (
    <p className={`mt-3 font-body text-[13px] font-semibold ${className}`}>
      <span className="text-hot-pink">✦</span> {text}
    </p>
  );
}

function CreamPills({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-ink bg-cream px-3 py-1 font-body text-[11px] text-ink"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function DarkPills({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-white px-3 py-1 font-body text-[11px] text-white"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

/** Full-width hero card — diagonal cream/pink split. */
function ViraCard() {
  return (
    <a
      href={VIRA.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="group relative block min-h-[280px] w-full overflow-hidden border-[1.5px] border-ink bg-cream"
    >
      <div
        className="absolute inset-0 bg-hot-pink transition-colors duration-300 group-hover:bg-[#e0006a]"
        style={{ clipPath: "polygon(35% 0%, 100% 0%, 100% 100%, 15% 100%)" }}
        aria-hidden
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 select-none font-display text-[8rem] leading-none text-white/30 sm:block"
      >
        →
      </span>

      <div className="relative z-10 flex h-full min-h-[280px] max-w-[60%] flex-col justify-between p-8 sm:max-w-[50%] sm:p-10">
        <div>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-4 left-8 select-none font-display text-[4.5rem] leading-none text-ink/[0.06] sm:text-[5rem]"
          >
            01
          </span>
          <h3 className="relative font-display text-[2.75rem] font-bold leading-none text-ink sm:text-[4rem]">
            {VIRA.name}
          </h3>
          <p className="mt-4 max-w-sm font-body text-sm text-ink/70 sm:text-base">
            {VIRA.desc}
          </p>
          <Proof text={VIRA.proof} className="text-ink" />
        </div>
        <CreamPills stack={VIRA.stack} />
      </div>

      <span className="absolute bottom-6 right-8 z-10 font-body text-sm text-white">
        → view
      </span>
    </a>
  );
}

function CardA({ project, number }: { project: Project; number: string }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="group relative flex h-full min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-[4px] border-t-[1.5px] border-r-[1.5px] border-b-[1.5px] border-l-[4px] border-ink border-l-hot-pink bg-cream p-6 transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[6rem] leading-none text-ink/[0.05]"
      >
        {number}
      </span>

      <div className="relative z-10">
        <h3 className="font-display text-[2rem] font-bold leading-tight text-ink">
          {project.name}
        </h3>
        <p className="mt-2 font-body text-sm text-ink/70">{project.desc}</p>
        <Proof text={project.proof} className="text-ink" />
      </div>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-3">
        <CreamPills stack={project.stack} />
        <span className="whitespace-nowrap font-body text-[0.875rem] font-medium text-hot-pink">
          → view
        </span>
      </div>

      <span className="absolute bottom-0 left-0 h-[3px] w-full bg-hot-pink" />
    </a>
  );
}

function CardB({ project, number }: { project: Project; number: string }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      className="group relative flex h-full min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-ink p-6 transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-6 right-2 select-none font-display text-[6rem] leading-none text-white/[0.08]"
      >
        {number}
      </span>

      <div className="relative z-10">
        <h3 className="font-display text-[2rem] font-bold leading-tight text-warm-white">
          {project.name}
        </h3>
        <p className="mt-2 font-body text-sm text-[#888]">{project.desc}</p>
        <Proof text={project.proof} className="text-warm-white" />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <DarkPills stack={project.stack} />
        <span className="whitespace-nowrap font-body text-[0.875rem] font-medium text-hot-pink">
          → view
        </span>
      </div>

      <span className="absolute bottom-0 left-0 h-[3px] w-full bg-hot-pink" />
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
          <p
            className="font-display italic text-ink"
            style={{ fontSize: "clamp(3rem, 6vw, 5rem)", marginBottom: "2.5rem" }}
          >
            shipped, not just built
          </p>
        </FadeIn>

        <div className="flex flex-col gap-4">
          <FadeIn delay={0}>
            <ViraCard />
          </FadeIn>

          <div className="flex flex-col gap-4 lg:flex-row">
            <FadeIn delay={0.1} className="lg:w-[45%]">
              <CardA project={DEWBETTER} number="02" />
            </FadeIn>
            <FadeIn delay={0.2} className="lg:w-[55%]">
              <CardB project={MPOWERED} number="03" />
            </FadeIn>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row">
            <FadeIn delay={0.3} className="lg:w-[55%]">
              <CardA project={SECURITY_COPILOT} number="04" />
            </FadeIn>
            <FadeIn delay={0.4} className="lg:w-[45%]">
              <CardB project={SQL_ASSISTANT} number="05" />
            </FadeIn>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row">
            <FadeIn delay={0.5} className="lg:w-[45%]">
              <CardA project={PORTFOLIO_LIVE} number="06" />
            </FadeIn>
            <FadeIn delay={0.6} className="lg:w-[55%]">
              <CardB project={CYBERRISK_AI} number="07" />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

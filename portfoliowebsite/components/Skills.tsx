"use client";

import FadeIn from "./FadeIn";

const COLUMNS = [
  {
    title: "ai & agents ✦",
    items: [
      "ReAct agents",
      "Tool calling",
      "Structured outputs",
      "Evals & benchmarking",
      "QLoRA fine-tuning",
      "RAG pipelines",
      "LLM orchestration",
      "Ollama",
      "Groq / Llama",
      "Claude Code",
      "Pinecone",
    ],
  },
  {
    title: "full stack",
    items: [
      "Python",
      "TypeScript",
      "SQL",
      "React",
      "React Native",
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Redis",
      "Docker",
      "AWS",
      "Git",
      "GitHub Actions",
      "Agile",
      "Gherkin-style specs",
    ],
  },
  {
    title: "security",
    items: [
      "eJPT certified",
      "OWASP WSTG",
      "Burp Suite",
      "Penetration testing",
      "CVSS v3.1",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="grain relative overflow-hidden bg-cream px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="font-hand text-3xl text-hot-pink sm:text-4xl">
            how i build
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {COLUMNS.map((col, i) => (
            <FadeIn key={col.title} delay={i * 0.1}>
              <h3 className="font-hand text-2xl text-ink sm:text-3xl">
                {col.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {col.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink bg-cream px-3 py-1.5 font-body text-xs text-ink sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

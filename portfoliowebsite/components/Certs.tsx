"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import claudeCodeImg from "@/claude-code-101.png";
import ejptImg from "@/ejpt.jpeg";
import aiFluencyImg from "@/ai-fluency.jpeg";
import privacyImg from "@/privacy-in-practice.jpeg";
import ibmCyberImg from "@/ibm-cybersecurity-fundamentals.png";
import aiCapabilitiesImg from "@/ai-capabilities-and-limitations.jpeg";

const CERTS: {
  name: string;
  issuer: string;
  rotate: number;
  image: StaticImageData;
}[] = [
  {
    name: "AI Capabilities and Limitations",
    issuer: "Anthropic",
    rotate: 3,
    image: aiCapabilitiesImg,
  },
  { name: "Claude Code 101", issuer: "Anthropic", rotate: -4, image: claudeCodeImg },
  { name: "eJPT", issuer: "INE Security", rotate: 3, image: ejptImg },
  { name: "AI Fluency", issuer: "Anthropic", rotate: -2, image: aiFluencyImg },
  {
    name: "Privacy in Practice",
    issuer: "Office of the Australian Information Commissioner",
    rotate: 4,
    image: privacyImg,
  },
  {
    name: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    rotate: -3,
    image: ibmCyberImg,
  },
];

function StarDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <path
        d="M20 2L23.5 15.5L37 20L23.5 24.5L20 38L16.5 24.5L3 20L16.5 15.5L20 2Z"
        fill="#FF2D8B"
      />
    </svg>
  );
}

export default function Certs() {
  return (
    <section
      id="certs"
      className="grain relative overflow-hidden bg-warm-white px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <p className="font-hand text-3xl text-hot-pink sm:text-4xl">
            proof of work
          </p>
        </FadeIn>

        <div className="mt-16 flex flex-wrap items-start justify-center gap-10 sm:justify-start sm:gap-12">
          {CERTS.map((cert, i) => (
            <FadeIn key={cert.name} delay={i * 0.1}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: cert.rotate }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-[220px] bg-warm-white p-3 pb-6 shadow-[0_16px_35px_-12px_rgba(13,13,13,0.3)] sm:w-[240px]"
              >
                <div className="relative aspect-[4/3] w-full">
                  <div className="absolute inset-0 overflow-hidden bg-cream">
                    <Image
                      src={cert.image}
                      alt={`${cert.name} certificate`}
                      fill
                      sizes="240px"
                      className="object-contain"
                    />
                  </div>
                  <StarDoodle className="absolute -right-2 -top-2 h-7 w-7 drop-shadow-sm" />
                </div>
                <p className="mt-4 text-center font-display text-lg font-bold leading-tight text-ink">
                  {cert.name}
                </p>
                {cert.issuer && (
                  <p className="mt-1 text-center font-body text-xs text-ink/60">
                    {cert.issuer}
                  </p>
                )}
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

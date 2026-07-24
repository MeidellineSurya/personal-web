"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import contactImg from "@/contact.png";

const LINKS = [
  { label: "meidellinesurya@gmail.com", href: "mailto:meidellinesurya@gmail.com", rotate: -2 },
  { label: "github.com/MeidellineSurya", href: "https://github.com/MeidellineSurya", rotate: 1.5 },
  { label: "linkedin.com/in/meidellinesurya", href: "https://linkedin.com/in/meidellinesurya", rotate: -1.5 },
  { label: "vira-search.vercel.app", href: "https://vira-search.vercel.app", rotate: 2 },
];

function DuotonePhoto({ className }: { className?: string }) {
  return (
    <div className={`relative inline-block ${className ?? ""}`}>
      <Image
        src={contactImg}
        alt="Meidelline Surya"
        className="block h-full w-auto grayscale contrast-110"
      />
      <div
        className="absolute inset-0 bg-hot-pink mix-blend-multiply"
        style={{
          opacity: 0.55,
          maskImage: `url(${contactImg.src})`,
          WebkitMaskImage: `url(${contactImg.src})`,
          maskMode: "alpha",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
        aria-hidden
      />
    </div>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="grain relative overflow-hidden bg-cream px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="relative">
          <FadeIn>
            <h2
              className="relative z-[5] font-display font-black leading-[0.85] text-ink"
              style={{ fontSize: "clamp(4rem, 11vw, 8.5rem)" }}
            >
              let&apos;s talk.
            </h2>
          </FadeIn>

          <motion.div
            className="relative z-10 mx-auto mt-10 w-[220px] sm:absolute sm:right-0 sm:top-1/2 sm:mt-0 sm:w-[260px] sm:-translate-y-1/2 lg:w-[300px]"
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 4 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-hot-pink"
              aria-hidden
            />
            <DuotonePhoto className="relative mx-auto h-[220px] sm:h-[280px] lg:h-[320px]" />
          </motion.div>
        </div>

        <FadeIn delay={0.15}>
          <p className="relative z-[5] mt-12 max-w-sm font-hand text-xl text-hot-pink sm:mt-8 sm:text-2xl">
            always open to internships, collabs &amp; cool projects ✦
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="relative z-[5] mt-16 flex flex-wrap gap-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                data-cursor-hover
                style={{ transform: `rotate(${link.rotate}deg)` }}
                className="inline-flex items-center rounded-full border-2 border-ink bg-warm-white px-5 py-2.5 font-body text-sm text-ink transition-colors hover:border-hot-pink hover:bg-hot-pink hover:text-warm-white sm:text-base"
              >
                {link.label}
              </a>
            ))}
          </div>
        </FadeIn>

        <div className="relative z-[5] mt-24 border-t border-ink/10 pt-6">
          <p className="font-body text-xs text-ink/50">built by mei © 2026</p>
        </div>
      </div>
    </section>
  );
}

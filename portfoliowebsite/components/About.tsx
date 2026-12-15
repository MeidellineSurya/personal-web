"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView } from "framer-motion";
import FadeIn from "./FadeIn";
import aboutImg from "@/about-1.png";

const STATS = [
  { value: "H1 WAM", label: "University of Melbourne" },
  { value: "7", label: "projects shipped" },
  { value: "692", label: "DewBetter tests in CI" },
  { value: "Full", label: "working rights in AU" },
];

/** Counts whole-number stats up from 0 the first time they scroll into view. */
function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || !/^\d+$/.test(value)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, Number(value), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <p ref={ref} className="font-display text-3xl font-medium leading-none text-ink sm:text-4xl">
      {shown}
    </p>
  );
}

export default function About() {
  return (
    <section id="about" className="grain relative overflow-hidden bg-warm-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="font-hand text-3xl text-hot-pink sm:text-4xl">
            hi, since you&apos;re new here
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
          {/* Left: pull-quote + bio */}
          <div>
            <FadeIn delay={0.1}>
              <p className="font-display text-3xl italic leading-[1.15] text-ink sm:text-4xl lg:text-[2.75rem]">
                &ldquo;I&apos;d rather ship one thing people use than ten
                that only demo well.&rdquo;
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-ink/70 sm:text-lg">
                I&apos;m a Computing and Software Systems graduate from the
                University of Melbourne, building AI products and SaaS
                platforms that people actually use. I founded VIRA and launched
                it through the Enactus ENaccelerator, then stayed on to design
                its curriculum and mentor 15 student founders. Before that, I
                scoped a roadmap for a non-profit client with MTech Consulting
                Club. eJPT certified, and generally happiest when I&apos;m
                shipping something new.
              </p>
            </FadeIn>
          </div>

          {/* Right: polaroid photo */}
          <FadeIn delay={0.25} className="mx-auto w-full max-w-[320px] lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: 0 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[320px] bg-warm-white p-3 pb-12 shadow-[0_20px_45px_-15px_rgba(13,13,13,0.35)] sm:max-w-[360px] sm:p-4 sm:pb-16"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-cream">
                <Image
                  src={aboutImg}
                  alt="Meidelline Surya smiling"
                  fill
                  sizes="(min-width: 640px) 360px, 320px"
                  className="object-cover object-top"
                />
              </div>
              <p className="absolute bottom-3 left-0 w-full rotate-1 text-center font-hand text-lg text-ink sm:bottom-4 sm:text-xl">
                building things that actually ship ✦
              </p>
            </motion.div>
          </FadeIn>
        </div>

        {/* Stats bar */}
        <FadeIn delay={0.1}>
          <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-ink/10 py-7 sm:mt-20 lg:grid-cols-4">
            {STATS.map(({ value, label }) => (
              <li key={label}>
                <StatValue value={value} />
                <p className="mt-2.5 font-body text-[10px] uppercase leading-snug tracking-[0.16em] text-balance text-ink/55 sm:text-[11px]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}

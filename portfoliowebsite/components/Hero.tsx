"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import Magnetic from "./Magnetic";
import heroImg from "@/hero.png";

const NAME = "MEIDELLINE";

/** Typed in turn under the name: the three kinds of role being applied for. */
const ROLES = ["software engineer.", "ai engineer.", "full-stack engineer."];
const LONGEST_ROLE = ROLES.reduce((a, b) => (b.length > a.length ? b : a));
const STATIC_ROLE = "full-stack & ai engineer.";

const BLOB_PATH =
  "M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-1C87,14.3,81.4,28.6,73.1,41.1C64.8,53.6,53.8,64.3,40.9,71.4C28,78.5,14,82,-0.9,83.4C-15.8,84.8,-31.6,84.1,-44.2,77.1C-56.8,70.1,-66.2,56.8,-74.4,42.8C-82.6,28.8,-89.6,14.4,-88.9,0.4C-88.2,-13.6,-79.8,-27.2,-70.3,-39C-60.8,-50.8,-50.2,-60.8,-37.8,-68.7C-25.4,-76.6,-12.7,-82.4,1.3,-84.7C15.3,-87,30.6,-83.6,44.7,-76.4Z";

/** The blob reshaped: every point pushed in or out by a smooth wave around the
 * centre. Same commands and number count as BLOB_PATH, so the shapes morph. */
function reshape(waves: [k: number, phase: number, amp: number][]) {
  const nums = BLOB_PATH.match(/-?\d*\.?\d+/g)!.map(Number);
  const out: number[] = [];
  for (let i = 0; i < nums.length; i += 2) {
    const [x, y] = [nums[i], nums[i + 1]];
    const a = Math.atan2(y, x);
    const f = waves.reduce((s, [k, p, amp]) => s + amp * Math.sin(k * a + p), 1);
    out.push(x * f, y * f);
  }
  let n = 0;
  return BLOB_PATH.replace(/-?\d*\.?\d+/g, () => out[n++].toFixed(1));
}

const BLOB_SHAPES = [
  BLOB_PATH,
  reshape([[3, 0.4, 0.07], [2, 1.9, 0.03]]),
  reshape([[2, 2.6, 0.08], [4, 0.8, 0.025]]),
  reshape([[3, 3.8, 0.06], [5, 1.2, 0.02]]),
  BLOB_PATH,
];

const nameContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const letterVariant = {
  hidden: { y: "100%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Types each role, holds it, deletes it, moves on. Static text with reduced motion. */
function TypedRole() {
  const [text, setText] = useState(ROLES[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(STATIC_ROLE);
      return;
    }
    let r = 0;
    let c = ROLES[0].length;
    let deleting = true;
    let timer: number;
    const tick = () => {
      let delay: number;
      if (deleting) {
        c -= 1;
        setText(ROLES[r].slice(0, c));
        if (c === 0) {
          deleting = false;
          r = (r + 1) % ROLES.length;
          delay = 350;
        } else delay = 35;
      } else {
        c += 1;
        setText(ROLES[r].slice(0, c));
        if (c === ROLES[r].length) {
          deleting = true;
          delay = 1900;
        } else delay = 75;
      }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <p className="font-hand text-2xl text-hot-pink sm:text-3xl">
      <span className="sr-only">software, ai and full-stack engineer</span>
      {/* The invisible copy reserves the longest role's width so the arrow beside it stays put. */}
      <span aria-hidden className="inline-grid">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {LONGEST_ROLE}
          <span className="ml-0.5 inline-block w-[2px]" />
        </span>
        <span className="col-start-1 row-start-1 whitespace-nowrap">
          {text}
          <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] animate-[caret_1s_steps(1)_infinite] bg-hot-pink" />
        </span>
      </span>
    </p>
  );
}

const pill =
  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-xs font-medium transition-colors duration-300";

function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" className={className} fill="none" aria-hidden>
      <path
        d="M4 6C24 4 55 8 72 30C78 38 80 46 78 54"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 46C70 50 74 53 79 55C80 49 82 44 85 39"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The pink blob. It slowly changes shape, and with `follow` it drifts toward
 * the cursor (desktop only). Both are off with reduced motion. */
function Blob({
  className,
  style,
  follow = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  follow?: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 30, damping: 16 });
  const y = useSpring(0, { stiffness: 30, damping: 16 });

  useEffect(() => {
    if (!follow || reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 80);
      y.set((e.clientY / window.innerHeight - 0.5) * 60);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [follow, reduce, x, y]);

  return (
    <div className={className} style={style} aria-hidden>
      <motion.svg
        viewBox="0 0 200 200"
        className="block h-full w-full overflow-visible"
        style={{ x, y }}
        initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <g transform="translate(100 100)">
          <motion.path
            fill="#FF2D8B"
            d={BLOB_PATH}
            animate={reduce ? undefined : { d: BLOB_SHAPES }}
            transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
          />
        </g>
      </motion.svg>
    </div>
  );
}

/** Duotone photo. No rounding, no clip-path, no overflow-hidden — the PNG's own
 * transparent silhouette is the only shape. Sized via height + width:auto so the
 * wrapper (inline-block, no fixed width) shrink-wraps to the rendered image box,
 * letting the tint overlay align to it pixel-for-pixel via a matching alpha mask. */
function DuotonePhoto({
  heightClassName,
  className,
}: {
  heightClassName: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-block ${heightClassName} ${className ?? ""}`}>
      <Image
        src={heroImg}
        alt="Meidelline Surya"
        priority
        className={`block h-full w-auto grayscale contrast-110`}
      />
      <div
        className="absolute inset-0 bg-hot-pink mix-blend-multiply"
        style={{
          opacity: 0.55,
          maskImage: `url(${heroImg.src})`,
          WebkitMaskImage: `url(${heroImg.src})`,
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

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex w-full flex-col justify-center overflow-hidden bg-cream"
      style={{ minHeight: "100vh", paddingTop: "80px" }}
    >
      <div>
        {/* Availability badge */}
        <motion.div
          className="relative z-[5] mb-5 pl-6 sm:mb-6 sm:pl-10 lg:pl-[40px]"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-warm-white/70 px-3 py-1.5 font-body text-[10px] font-medium uppercase tracking-[0.16em] text-ink sm:text-[11px]">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hot-pink opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-hot-pink" />
            </span>
            open to SWE, AI &amp; full-stack roles
          </span>
        </motion.div>

        {/* Name row + desktop photo/blob overlay — isolated together so the
            photo centers vertically on the name band specifically, not on
            the subtitle below it too. */}
        <div className="relative">
          <div className="relative z-[5]">
            <motion.h1
              variants={nameContainer}
              initial="hidden"
              animate="show"
              aria-label={NAME}
              className="block whitespace-nowrap font-display font-black leading-[0.82] tracking-tight text-ink pl-6 text-[14vw] sm:pl-10 sm:text-[14.5vw] lg:pl-[40px] lg:text-[clamp(6rem,15vw,13rem)] lg:tracking-[-0.05em]"
            >
              {NAME.split("").map((letter, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span variants={letterVariant} className="inline-block">
                    {letter}
                  </motion.span>
                </span>
              ))}
            </motion.h1>
          </div>

          {/* Photo + blob — desktop: absolute, center-right, vertically centered on the name row.
              The blob sits behind the name; the photo sits in front of it. */}
          <Blob
            follow
            className="absolute z-[1] hidden lg:block"
            style={{
              left: "45%",
              top: "50%",
              width: 500,
              height: 500,
              transform: "translate(-50%, -50%)",
            }}
          />
          <motion.div
            className="absolute z-20 hidden lg:block"
            style={{ left: "45%", top: "50%", transform: "translate(-50%, -50%)" }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <DuotonePhoto heightClassName="h-[52vh]" />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -right-24 top-1/2 -translate-y-1/2 rotate-6 font-hand text-lg text-ink"
            >
              that&apos;s me ✦
            </motion.p>
          </motion.div>
        </div>

        {/* Photo — mobile/tablet: stacked below the name with its own blob */}
        <div className="relative z-10 mx-auto mt-6 w-[240px] sm:w-[300px] lg:hidden">
          <Blob className="absolute left-1/2 top-1/2 z-[1] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 sm:h-[280px] sm:w-[280px]" />
          <motion.div
            className="relative z-10 flex justify-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <DuotonePhoto heightClassName="h-[240px] sm:h-[300px]" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute left-2 top-0 z-10 -rotate-6 font-hand text-sm text-ink"
          >
            that&apos;s me ✦
          </motion.p>
        </div>

        {/* Subtitle — below-left, in front of the name */}
        <motion.div
          className="relative z-[5] mt-8 max-w-[440px] flex flex-col items-start gap-3 pl-6 sm:pl-10 lg:pl-[40px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex items-center gap-2">
            <TypedRole />
            <ArrowDoodle className="mt-6 hidden h-10 w-16 -rotate-3 text-ink sm:block" />
          </div>
          <p className="max-w-[296px] font-body text-sm text-ink/70 sm:max-w-[280px] sm:text-base">
            CS grad @ University of Melbourne — I build AI features end to
            end, and measure whether they actually help.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <Magnetic>
              <a href="#work" data-cursor-hover className={`${pill} bg-ink text-warm-white hover:bg-hot-pink`}>
                see my work <span aria-hidden>→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://linkedin.com/in/meidellinesurya"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className={`${pill} border border-ink/25 text-ink hover:border-hot-pink hover:text-hot-pink`}
              >
                linkedin
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://github.com/MeidellineSurya"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className={`${pill} border border-ink/25 text-ink hover:border-hot-pink hover:text-hot-pink`}
              >
                github
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

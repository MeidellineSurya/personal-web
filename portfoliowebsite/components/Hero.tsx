"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import heroImg from "@/hero.png";

const NAME = "MEIDELLINE";

const BLOB_PATH =
  "M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-1C87,14.3,81.4,28.6,73.1,41.1C64.8,53.6,53.8,64.3,40.9,71.4C28,78.5,14,82,-0.9,83.4C-15.8,84.8,-31.6,84.1,-44.2,77.1C-56.8,70.1,-66.2,56.8,-74.4,42.8C-82.6,28.8,-89.6,14.4,-88.9,0.4C-88.2,-13.6,-79.8,-27.2,-70.3,-39C-60.8,-50.8,-50.2,-60.8,-37.8,-68.7C-25.4,-76.6,-12.7,-82.4,1.3,-84.7C15.3,-87,30.6,-83.6,44.7,-76.4Z";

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

function Blob({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      <path fill="#FF2D8B" d={BLOB_PATH} transform="translate(100 100)" />
    </motion.svg>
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
              className="block font-display font-black leading-[0.82] tracking-tight text-ink pl-6 text-[clamp(5rem,13vw,7rem)] sm:pl-10 sm:text-[clamp(6rem,15vw,10rem)] lg:whitespace-nowrap lg:pl-[40px] lg:text-[clamp(6rem,15vw,13rem)] lg:tracking-[-0.05em]"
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

          {/* Photo + blob — desktop: absolute, in front of the name, center-right, vertically centered on the name row */}
          <Blob
            className="absolute z-10 hidden lg:block"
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
        <div className="relative z-[5] mt-8 max-w-[320px] flex flex-col items-start gap-3 pl-6 sm:pl-10 lg:pl-[40px]">
          <div className="relative flex items-center gap-2">
            <p className="font-hand text-2xl text-hot-pink sm:text-3xl">
              cs student. ai builder. founder.
            </p>
            <ArrowDoodle className="mt-6 hidden h-10 w-16 -rotate-3 text-ink sm:block" />
          </div>
          <p className="font-body text-sm text-ink/70 sm:text-base">
            final-year CS @ University of Melbourne — building AI products
            that actually ship.
          </p>
        </div>
      </div>
    </section>
  );
}

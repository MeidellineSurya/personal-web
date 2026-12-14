"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import walkImg from "@/family-walk.jpg";
import smilesImg from "@/family-smiles.jpg";
import stoleImg from "@/family-stole.jpg";

type Photo = {
  src: StaticImageData;
  alt: string;
  caption: string;
  rotate: number;
  sizes: string;
  /** Grid placement: the landscape photo spans both columns on phones and sits in the middle on desktop. */
  className: string;
};

const PHOTOS: Photo[] = [
  {
    src: smilesImg,
    alt: "Meidelline's family smiling and talking with Meidelline, who is in a graduation gown",
    caption: "my biggest fans ✦",
    rotate: 1.5,
    sizes: "(min-width: 768px) 42vw, 100vw",
    className: "col-span-2 md:col-span-1 md:order-2",
  },
  {
    src: walkImg,
    alt: "Meidelline in a graduation gown and Class of 2026 stole, walking hand in hand with family",
    caption: "class of 2026",
    rotate: -3,
    sizes: "(min-width: 768px) 28vw, 50vw",
    className: "md:order-1",
  },
  {
    src: stoleImg,
    alt: "Meidelline's family adjusting the graduation stole",
    caption: "we did it",
    rotate: 2.5,
    sizes: "(min-width: 768px) 28vw, 50vw",
    className: "md:order-3",
  },
];

export default function Family() {
  return (
    <section
      id="family"
      className="grain relative overflow-hidden bg-ink px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="font-hand text-3xl text-hot-pink sm:text-4xl">
            the people who got me here
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2
            className="mt-6 max-w-4xl font-display font-medium leading-[1.05] text-warm-white"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)" }}
          >
            first in my family to graduate, <em className="italic">never&nbsp;on&nbsp;my&nbsp;own</em>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-warm-white/70 sm:text-lg">
            I&apos;m the first in my family to finish university. My name is on
            the degree, but it belongs to them too. None of it happens without
            the people in these photos. Thank you for getting me here.
          </p>
        </FadeIn>

        <div className="mt-16 grid grid-cols-2 items-center gap-x-4 gap-y-10 sm:gap-x-8 md:mt-20 md:grid-cols-[1fr_1.5fr_1fr] md:gap-x-10">
          {PHOTOS.map((photo, i) => (
            <motion.figure
              key={photo.caption}
              initial={{ opacity: 0, y: 24, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`relative bg-warm-white p-2 pb-9 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] sm:p-3 sm:pb-12 ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes={photo.sizes}
                placeholder="blur"
                className="h-auto w-full"
              />
              <figcaption className="absolute bottom-2 left-0 w-full text-center font-hand text-base text-ink sm:bottom-3 sm:text-xl">
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

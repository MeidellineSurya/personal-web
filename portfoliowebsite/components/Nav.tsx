"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#work", label: "work" },
  { href: "#experience", label: "experience" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  /** id of the section currently in view; only sections with a link light one up. */
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = "";
      for (const s of sections) if (s.getBoundingClientRect().top < window.innerHeight * 0.45) current = s.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <motion.div
          className="absolute inset-0 border-b border-ink/10"
          initial={false}
          animate={{
            backgroundColor: scrolled
              ? "rgba(245, 240, 232, 0.85)"
              : "rgba(245, 240, 232, 0)",
            backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
            borderBottomColor: scrolled
              ? "rgba(13, 13, 13, 0.1)"
              : "rgba(13, 13, 13, 0)",
          }}
          transition={{ duration: 0.3 }}
          style={{ backdropFilter: scrolled ? "blur(12px)" : "none" }}
        />
        {/* Reading progress */}
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-hot-pink"
          style={{ scaleX: progress }}
        />
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
          <a
            href="#top"
            className="font-display text-2xl font-extrabold tracking-tight text-hot-pink"
            data-cursor-hover
          >
            MEI
          </a>

          <ul className="hidden items-center gap-10 font-body text-xs font-medium uppercase tracking-[0.18em] text-ink sm:flex">
            {LINKS.map((link) => {
              const isActive = link.href === `#${active}`;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-hover
                    aria-current={isActive ? "true" : undefined}
                    className={`relative transition-colors hover:text-hot-pink ${isActive ? "text-hot-pink" : ""}`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-1.5 left-0 h-[1.5px] w-full bg-hot-pink"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            data-cursor-hover
            aria-label="Open menu"
            className="flex flex-col gap-1.5 sm:hidden"
          >
            <span className="block h-[2px] w-7 bg-ink" />
            <span className="block h-[2px] w-7 bg-ink" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-hot-pink px-8 py-6 sm:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold text-warm-white">
                MEI
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-3xl leading-none text-warm-white"
              >
                &times;
              </button>
            </div>

            <ul className="mt-16 flex flex-1 flex-col justify-center gap-8">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-5xl font-bold capitalize text-warm-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <p className="font-hand text-lg text-warm-white/80">
              see you around ✦
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

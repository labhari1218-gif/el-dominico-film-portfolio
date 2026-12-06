import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  CV_FILENAME,
  CV_HREF,
  NAV_SECTIONS,
  SOCIAL_LINKS,
  scrollToSection,
} from "@/lib/site-links";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleNavigate = (href: string) => {
    setOpen(false);
    scrollToSection(href);
  };

  const lineTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <MotionConfig reducedMotion="user">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="fixed right-6 top-5 z-50 flex size-11 cursor-pointer flex-col items-center justify-center gap-[4px] rounded-full border border-[#E5E5E5] bg-white/90 text-black backdrop-blur-md transition-colors hover:border-black focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
      >
        <motion.span
          animate={open ? { y: 5.5, rotate: 45 } : { y: 0, rotate: 0 }}
          transition={lineTransition}
          className="block h-[1.5px] w-4 bg-black"
        />
        <motion.span
          animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={lineTransition}
          className="block h-[1.5px] w-4 bg-black"
        />
        <motion.span
          animate={open ? { y: -5.5, rotate: -45 } : { y: 0, rotate: 0 }}
          transition={lineTransition}
          className="block h-[1.5px] w-4 bg-black"
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.24 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px]"
            />

            <motion.aside
              key="nav-drawer"
              id="site-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reducedMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={
                reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }
              }
              className="fixed inset-y-0 right-0 z-40 flex w-full flex-col justify-between overflow-y-auto border-l border-[#E5E5E5] bg-[#FFFFFF] p-6 pt-20 text-[#000000] shadow-2xl sm:w-[440px] sm:p-10 sm:pt-24"
            >
              <div>
                <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#666666]">
                  INDEX // NAVIGATION
                </p>

                <nav aria-label="Section index">
                  <ul className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                    {NAV_SECTIONS.map((item, index) => (
                      <motion.li
                        key={item.href}
                        initial={reducedMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { delay: 0.04 + index * 0.035, duration: 0.28, ease: "easeOut" }
                        }
                      >
                        <a
                          href={item.href}
                          onClick={(event) => {
                            event.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors hover:bg-[#FAFAFA]"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-mono text-[10px] uppercase text-[#666666] transition-colors group-hover:text-black">
                              {item.number}
                            </span>
                            <span className="font-display text-2xl uppercase leading-none tracking-tight text-black transition-transform duration-200 group-hover:translate-x-1.5">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-[#666666] opacity-0 transition-all duration-200 group-hover:text-black group-hover:opacity-100" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="mt-8 space-y-5 border-t border-[#E5E5E5] pt-6">
                <a
                  href={CV_HREF}
                  download={CV_FILENAME}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:bg-neutral-800"
                >
                  <span>Download CV</span>
                  <ArrowDown className="size-3.5" />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {SOCIAL_LINKS.map((link) => {
                    const shortLabel = link.label === "X / Twitter" ? "X" : link.label;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#666666] transition-colors hover:text-black"
                      >
                        {shortLabel}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

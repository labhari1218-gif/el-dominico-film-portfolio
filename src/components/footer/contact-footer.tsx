import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  CONTACT_EMAIL,
  CV_FILENAME,
  CV_HREF,
  SOCIAL_LINKS,
  scrollToSection,
} from "@/lib/site-links";

const INDEX_LINKS = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Education & Teaching", href: "#education" },
  { label: "Honors", href: "#honors" },
  { label: "Talks & Service", href: "#outreach" },
] as const;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still surface feedback
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer
        id="contact"
        aria-label="Contact and footer"
        className="overflow-hidden bg-[#0A0A0A] px-6 pt-16 text-white lg:px-[6.5%] lg:pt-24"
      >
        {/* Upper CTA Band */}
        <div className="pb-12 lg:pb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A3A3]">
            CONTACT // OPEN TO RESEARCH COLLABORATIONS &amp; SPEAKING
          </p>
          <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            LET&rsquo;S BUILD TRUSTWORTHY AI.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-[#A3A3A3] md:text-base">
            Reach out for research collaborations, PhD discussions, or speaking invitations.
          </p>
        </div>

        {/* Middle 3-Column Utility Grid */}
        <div className="grid grid-cols-1 border-y border-[#222222] md:grid-cols-3 md:divide-x md:divide-[#222222]">
          {/* Column 1: DIRECT */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#222222] py-8 md:border-b-0 md:pr-8 lg:py-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373]">
                DIRECT
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={() => {
                    void handleCopyEmail();
                  }}
                  className="group block break-all font-display text-2xl uppercase tracking-tight text-white transition-opacity hover:opacity-75 sm:text-3xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      void handleCopyEmail();
                    }}
                    aria-live="polite"
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#222222] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3 text-white" />
                        <span className="text-white">COPIED ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3] transition-colors hover:text-white"
                  >
                    <span>Open Mail</span>
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <a
                href={CV_HREF}
                download={CV_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs uppercase tracking-[0.1em] text-black transition-colors hover:bg-neutral-200"
              >
                <span>Download CV</span>
                <ArrowDown className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: INDEX */}
          <div className="flex flex-col justify-between gap-8 border-b border-[#222222] py-8 md:border-b-0 md:px-8 lg:py-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373]">
                INDEX
              </p>
              <nav aria-label="Footer section links" className="mt-5">
                <ul className="space-y-3">
                  {INDEX_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(event) => {
                          event.preventDefault();
                          scrollToSection(item.href);
                        }}
                        className="inline-flex items-center gap-2 text-sm text-[#D4D4D4] transition-colors hover:text-white"
                      >
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <button
                type="button"
                onClick={() => scrollToSection("#hero")}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#222222] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <span>Back to Top</span>
                <ArrowUp className="size-3" />
              </button>
            </div>
          </div>

          {/* Column 3: ELSEWHERE */}
          <div className="flex flex-col justify-between gap-8 py-8 md:pl-8 lg:py-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373]">
                ELSEWHERE
              </p>
              <nav aria-label="Social links" className="mt-5">
                <ul className="space-y-3">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-2 text-sm text-[#D4D4D4] transition-colors hover:text-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="size-3.5 text-[#737373] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373]">
              IISER BHOPAL · BHOPAL, INDIA
            </p>
          </div>
        </div>

        {/* Bottom Signature Wordmark */}
        <div className="pt-10 lg:pt-14">
          <motion.p
            initial={reducedMotion ? false : { y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
            }
            className="w-full select-none text-center font-display text-[15.2vw] uppercase leading-[0.8] tracking-tighter text-white"
          >
            GAURAV KUMAR
          </motion.p>
        </div>

        {/* Minimal Legal / Copyright Bar */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#1F1F1F] py-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373] sm:flex-row sm:items-center">
          <span>© 2026 GAURAV KUMAR</span>
          <span>ENGINEERED FOR TRUTHFUL AI</span>
        </div>
      </footer>
    </MotionConfig>
  );
}

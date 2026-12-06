import { useRef } from "react";
import { motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { education, teaching } from "./education-content";
import { publicAsset } from "@/lib/site-links";

type EditorialItem = {
  title: string;
  details: string;
  period?: string;
  cpi?: string;
};

function NumberedRow({ item, index }: { item: EditorialItem; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isCentered = useInView(ref, { margin: "-40% 0px -40% 0px", amount: 0.65 });
  const reducedMotion = useReducedMotion();

  return (
    <motion.li
      data-centered={isCentered}
      className="education-row relative grid grid-cols-[44px_minmax(0,1fr)] gap-5 border-b py-8 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-6"
      initial={false}
      animate={{ opacity: isCentered ? 1 : 0.35, x: isCentered && !reducedMotion ? 10 : 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span ref={ref} aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 h-px w-px" />
      <span aria-hidden="true" className="education-number font-display text-3xl leading-none sm:text-4xl">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-xl uppercase leading-tight">{item.title}</h3>
        {item.period && (
          <p className="mt-4 font-mono text-xs uppercase leading-6 text-education-secondary">
            {item.period} <span className="mx-1">·</span> CPI: {item.cpi}
          </p>
        )}
        <p className="mt-3 max-w-lg text-sm leading-7 text-education-secondary">
          {item.details}
        </p>
      </div>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-foreground"
        initial={false}
        animate={{ scaleX: isCentered ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.li>
  );
}

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25, mass: 0.6 });
  const drift = useTransform(smoothProgress, [0, 1], [16, -16]);
  const tilt = useTransform(smoothProgress, [0, 1], [-1, 1]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="education"
        aria-label="Education & Teaching"
        className="overflow-x-clip border-t border-research-border bg-background px-6 py-16 text-foreground lg:pl-[6.5%] lg:pr-0 lg:py-24"
      >
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:gap-0">
          <div className="relative z-10 min-w-0 lg:pr-8">
            <header className="pb-8">
              <h2 className="font-display text-5xl uppercase leading-none sm:text-6xl xl:text-7xl">Education</h2>
              <p className="mt-5 font-mono text-xs uppercase leading-6 text-education-secondary">
                Academic Training // 2015 – Present
              </p>
            </header>
            <ol className="border-t border-research-border">
              {education.map((item, index) => <NumberedRow key={item.title} item={item} index={index} />)}
            </ol>

            <header className="pb-8 pt-20 lg:pt-28">
              <h2 className="font-display text-5xl uppercase leading-[1.05] sm:text-6xl xl:text-7xl">
                Teaching<br />Assistant
              </h2>
              <p className="mt-5 max-w-lg font-mono text-xs uppercase leading-6 text-education-secondary">
                2023 – 2026 // IISER Bhopal · Bhopal, India · 7 Undergraduate &amp; Graduate Courses
              </p>
            </header>
            <ol className="border-t border-research-border">
              {teaching.map((item, index) => <NumberedRow key={item.title} item={item} index={index} />)}
            </ol>
          </div>

          <aside className="pointer-events-none flex min-w-0 items-center justify-end lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]" aria-label="Pointing robot">
            <motion.div
              className="w-full"
              initial={reducedMotion ? false : { x: 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src={publicAsset("images/white-pointing-robot.png")}
                alt="A humanoid robot on a white background pointing left toward the education and teaching entries"
              width={1200}
              height={896}
              loading="lazy"
              style={{ y: reducedMotion ? 0 : drift, rotate: reducedMotion ? 0 : tilt }}
              className="pointer-events-none h-auto w-full origin-bottom-right object-contain object-right-bottom mix-blend-multiply lg:h-[85vh] lg:scale-[1.35]"
            />
            </motion.div>
          </aside>
        </div>
      </section>
    </MotionConfig>
  );
}
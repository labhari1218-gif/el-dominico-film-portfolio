import { useRef } from "react";
import { motion, MotionConfig, useInView } from "framer-motion";
import robot from "@/assets/white-pointing-robot.png.asset.json";
import { education, teaching } from "./education-content";

type EditorialItem = {
  title: string;
  details: string;
  period?: string;
  cpi?: string;
};

function NumberedRow({ item, index }: { item: EditorialItem; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const isCentered = useInView(ref, { margin: "-45% 0px -45% 0px" });

  return (
    <motion.li
      ref={ref}
      data-centered={isCentered}
      className="education-row grid grid-cols-[64px_minmax(0,1fr)] gap-5 border-b py-8 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-7 sm:py-10"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <span aria-hidden="true" className="education-number font-display text-6xl leading-none sm:text-7xl">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-2xl uppercase leading-tight sm:text-3xl">{item.title}</h3>
        {item.period && (
          <p className="mt-4 font-mono text-xs uppercase leading-6 text-education-secondary">
            {item.period} <span className="mx-1">·</span> CPI: {item.cpi}
          </p>
        )}
        <p className="mt-3 max-w-lg text-sm leading-7 text-education-secondary sm:text-base">
          {item.details}
        </p>
      </div>
    </motion.li>
  );
}

export function EducationSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="education-teaching"
        aria-label="Education & Teaching"
        className="border-t border-research-border bg-background px-6 py-16 text-foreground lg:pl-[6.5%] lg:pr-4 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-0">
          <div className="min-w-0">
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

          <aside className="flex min-w-0 items-center justify-end lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]" aria-label="Pointing robot">
            <img
              src={robot.url}
              alt="A humanoid robot on a white background pointing left toward the education and teaching entries"
              width={1029}
              height={768}
              loading="lazy"
              className="h-auto w-full object-contain object-right-bottom mix-blend-multiply lg:h-[75vh] lg:max-h-[780px]"
            />
          </aside>
        </div>
      </section>
    </MotionConfig>
  );
}
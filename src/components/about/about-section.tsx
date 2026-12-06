import { motion, MotionConfig } from "framer-motion";
import { profileFacts, researchMethods } from "./about-content";
import { publicAsset } from "@/lib/site-links";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function AboutSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-research-border bg-background px-6 py-16 text-foreground lg:px-[6.5%] lg:py-24"
      >
        <header className="mb-10 border-b border-research-border pb-6 lg:mb-14">
          <h2
            id="about-heading"
            className="font-display text-4xl uppercase leading-none md:text-5xl"
          >
            About
          </h2>
        </header>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16"
        >
          <div className="group self-start overflow-hidden border border-research-border">
            <img
              src={publicAsset("images/conference-discussion.png")}
              alt="Gaurav Kumar presenting his research poster at a conference"
              loading="lazy"
              className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xs uppercase leading-relaxed text-research-muted">
              About // Reliable NLP for Fact Verification
            </span>
            <h3 className="mt-5 font-display text-4xl uppercase leading-[1.02] md:text-6xl">
              Evidence-aware reasoning in LLMs.
            </h3>
            <p className="mt-6 text-lg leading-8 text-research-muted">
              Language models are fluent. Making them truthful is the harder problem. My PhD
              research builds verification systems that reason over real evidence—combining
              entailment, multilingual retrieval, and multimodal grounding so models know what to
              trust, even in misinformation-heavy environments.
            </p>
            <dl className="mt-8 grid grid-cols-1 border-l border-t border-research-border sm:grid-cols-2 lg:mt-10">
              {profileFacts.map((fact) => (
                <div key={fact.label} className="border-b border-r border-research-border p-4">
                  <dt className="font-mono text-xs uppercase text-research-muted">{fact.label}</dt>
                  <dd className="mt-2 break-words font-medium">
                    {"href" in fact ? (
                      <a href={fact.href} className="underline-offset-4 hover:underline">
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        <div className="mt-20 lg:mt-28">
          <h3 className="mb-8 border-b border-research-border pb-5 font-mono text-xs uppercase">
            Research Interests &amp; Methods
          </h3>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {researchMethods.map((method, index) => (
              <motion.li
                key={method.title}
                variants={fadeUp}
                className="flex min-h-56 flex-col border border-research-border p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span className="font-mono text-xs text-research-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-8 font-display text-2xl uppercase leading-tight">
                  {method.title}
                </h4>
                <p className="mt-4 text-sm leading-7 text-research-muted">{method.text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { SelectedResearch } from "@/components/research/selected-research";
import { AboutSection } from "@/components/about/about-section";
import { EducationSection } from "@/components/education/education-section";
import { HonorsSection } from "@/components/honors/honors-section";
import { TalksSection } from "@/components/talks/talks-section";
import { ContactFooter } from "@/components/footer/contact-footer";
import { SiteNav } from "@/components/navigation/site-nav";
import { CV_FILENAME, CV_HREF, SOCIAL_LINKS, publicAsset, scrollToSection } from "@/lib/site-links";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gaurav Kumar — Engineering Truthful Artificial Intelligence" },
      {
        name: "description",
        content:
          "PhD researcher in AI, NLP, and graph reasoning, building systems that make models provably truthful.",
      },
      {
        property: "og:title",
        content: "Gaurav Kumar — Engineering Truthful Artificial Intelligence",
      },
      {
        property: "og:description",
        content:
          "PhD researcher in AI, NLP, and graph reasoning, building systems that make models provably truthful.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function IstClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{time ? `${time} IST` : "\u00A0"}</span>;
}

function Index() {
  return (
    <>
      <SiteNav />
      <main
        id="hero"
        className="relative min-h-screen overflow-hidden bg-background pb-[480px] text-foreground lg:pb-0"
      >
        {/* column guides */}
        <div className="pointer-events-none absolute inset-y-0 left-[26%] hidden w-px bg-border lg:block" />
        <div className="pointer-events-none absolute inset-y-0 left-[74%] hidden w-px bg-border lg:block" />

        <img
          src={publicAsset("images/hero_section_image.png")}
          alt="Portrait of Gaurav Kumar"
          width={1792}
          height={2400}
          className="absolute bottom-0 left-1/2 h-[480px] w-auto max-w-none -translate-x-1/2 object-contain mix-blend-multiply lg:h-[100vh]"
        />

        <div className="relative z-10 mx-auto grid min-h-screen grid-cols-1 px-6 pt-4 lg:grid-cols-[280px_1fr_280px] lg:px-[6.5%]">
          <div className="flex flex-col gap-10">
            <h1 className="font-display text-4xl uppercase leading-[1.05] tracking-normal lg:text-[44px]">
              Engineering
              <br />
              truthful
              <br />
              artificial
              <br />
              intelligence.
            </h1>
            <nav className="flex flex-col gap-4 font-mono text-sm uppercase">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit transition-opacity hover:opacity-50"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 lg:mt-0">
            <div className="flex items-start justify-between gap-4 font-mono text-xs uppercase lg:absolute lg:left-1/2 lg:top-6 lg:w-[430px] lg:-translate-x-1/2">
              <div className="shrink-0 pt-1">
                <IstClock />
              </div>
              <span className="text-right leading-relaxed">
                PhD Researcher //
                <br />
                AI, NLP &amp; Graph Reasoning
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col lg:mt-0">
            <div className="flex flex-wrap items-center justify-end gap-2 pr-14 lg:pr-4 xl:pr-0">
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("#contact");
                }}
                className="whitespace-nowrap rounded-full border border-border px-5 py-3 text-sm tracking-wide transition-colors hover:border-black hover:bg-accent"
              >
                Get In Touch
              </a>
              <a
                href={CV_HREF}
                download={CV_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E5E5] bg-white px-5 py-3 text-sm tracking-wide text-black transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <span>Download CV</span>
                <ArrowDown className="size-3.5" />
              </a>
            </div>
            <p className="mt-24 max-w-[280px] leading-relaxed">
              I&rsquo;m Gaurav Kumar. My PhD research solves a fundamental bottleneck in modern AI:
              making models provably truthful. From graph neural networks for automated
              fact-checking to safety-critical biomedical NLP, I design systems built to earn trust
              where errors aren&rsquo;t an option.
            </p>
          </div>
        </div>

        <h2 className="title-split pointer-events-none absolute inset-x-0 bottom-[4vh] z-20 text-center font-display text-[17vw] uppercase leading-[0.8] tracking-tighter">
          Gaurav Kumar
        </h2>
      </main>
      <AboutSection />
      <SelectedResearch />
      <EducationSection />
      <HonorsSection />
      <TalksSection />
      <ContactFooter />
    </>
  );
}

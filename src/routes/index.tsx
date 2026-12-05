import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/portrait_clean.png.asset.json";

const SHOWREEL_URL =
  "https://media.istockphoto.com/id/2291883427/video/artificial-intelligence-computer-systems-to-learn-reason-solve-problems-and-make-decisions.mp4?s=mp4-640x640-is&k=20&c=-B60rOzTUGrrbjxs253YPgmFykGsn5je0qywA2x6Gk4=";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "El Dominico — Visual Storytelling" },
      { name: "description", content: "Films for brands, artists, and founders who care how their story is felt." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* column guides */}
      <div className="pointer-events-none absolute inset-y-0 left-[26%] hidden w-px bg-border lg:block" />
      <div className="pointer-events-none absolute inset-y-0 left-[74%] hidden w-px bg-border lg:block" />

      <img
        src={portrait.url}
        alt="Portrait of El Dominico"
        width={740}
        height={918}
        className="absolute bottom-0 left-1/2 h-[95vh] w-auto max-w-none -translate-x-1/2 object-contain mix-blend-multiply"
      />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 px-6 pt-4 lg:grid-cols-[26%_48%_26%] lg:px-[12%] xl:px-0 xl:pl-[12%] xl:pr-6">
        <div className="flex flex-col gap-12">
          <h1 className="font-display text-5xl uppercase leading-[0.85] tracking-tight">
            Engineering<br />truthful<br />artificial<br />intelligence.
          </h1>
          <nav className="flex flex-col gap-4 font-mono text-sm uppercase">
            {["Instagram", "YouTube", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="w-fit transition-opacity hover:opacity-50">{s}</a>
            ))}
          </nav>
        </div>

        <div className="hidden justify-center gap-20 font-mono text-sm uppercase lg:flex">
          <span>4:57 PM</span>
          <span>2919 Manchaca Rd #102,<br />Austin, TX 78704</span>
        </div>

        <div className="mt-8 flex flex-col lg:mt-0">
          <a href="#" className="self-end rounded-full bg-primary px-10 py-6 text-primary-foreground transition-transform hover:scale-105">
            Talk To Me
          </a>
          <p className="mt-36 max-w-[250px] leading-relaxed">
            I direct and shoot films for brands, artists, and founders who care about how their story is felt, not just how it looks.
          </p>
          <div className="mt-10 aspect-[3/2] w-[250px] overflow-hidden">
            <video src={SHOWREEL_URL} className="h-full w-full object-cover" autoPlay muted loop playsInline controls={false} />
          </div>
        </div>
      </div>

      <h2 className="title-split pointer-events-none absolute inset-x-0 bottom-[4vh] z-20 text-center font-display text-[17vw] uppercase leading-[0.8] tracking-tighter">
        El Dominico
      </h2>
    </main>
  );
}

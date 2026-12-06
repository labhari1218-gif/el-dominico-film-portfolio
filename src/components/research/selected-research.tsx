import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { papers } from "./papers";

type Paper = (typeof papers)[number];

export function SelectedResearch() {
  const [selected, setSelected] = useState<Paper | null>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section
      aria-labelledby="research-heading"
      className="border-t border-research-border bg-background px-6 py-16 text-foreground lg:px-[6.5%] lg:py-24"
    >
      <header className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-research-border pb-6">
        <h2
          id="research-heading"
          className="font-display text-4xl uppercase leading-tight md:text-6xl"
        >
          Selected Research
        </h2>
        <span className="font-mono text-xs uppercase">07 Papers / 2026—2027</span>
      </header>
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 xl:gap-x-14">
        {papers.map((paper, index) => (
          <article key={paper.title} className="group flex min-w-0 flex-col">
            {paper.image ? (
              <Button
                variant="ghost"
                aria-label={`Inspect diagram: ${paper.title}`}
                onClick={() => {
                  setSelected(paper);
                  setZoomed(false);
                }}
                className="relative mb-6 aspect-[16/10] h-auto w-full overflow-hidden rounded-none border border-research-border bg-research-preview p-4 transition-colors hover:border-foreground hover:bg-research-preview"
              >
                <img
                  src={paper.image}
                  alt={`${paper.title} — architecture diagram`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                <span
                  className="absolute bottom-3 right-3 flex size-8 items-center justify-center border border-research-border bg-background text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                  aria-hidden="true"
                >
                  <Maximize2 />
                </span>
              </Button>
            ) : (
              <div className="mb-6 flex aspect-[16/10] flex-col justify-between border border-research-border bg-research-preview p-4 md:p-8">
                <span className="font-mono text-xs leading-relaxed">
                  MANUSCRIPT UNDER REVIEW // 2026
                </span>
                <div className="font-display text-3xl uppercase leading-tight md:text-4xl">
                  Same Evidence.
                  <br />
                  Different Verdicts.
                </div>
                <span className="font-mono text-xs uppercase leading-relaxed">
                  Evidence / Reasoning / Verdict Assignment
                </span>
              </div>
            )}
            <div className="mb-4 flex items-start gap-4 font-mono text-xs uppercase leading-relaxed">
              <span className="shrink-0 text-research-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{paper.meta}</span>
            </div>
            <h3 className="mb-3 text-2xl font-medium leading-snug">{paper.title}</h3>
            <p className="mb-4 font-mono text-xs leading-relaxed text-research-muted">
              {paper.authors}
            </p>
            <p className="mb-6 text-sm leading-7 text-research-muted">{paper.description}</p>
            <div className="mt-auto border-b border-research-border pb-7">
              {paper.href ? (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-research-border px-5 font-mono text-xs shadow-none"
                >
                  <a href={paper.href} target="_blank" rel="noopener noreferrer">
                    READ PAPER <ArrowUpRight />
                  </a>
                </Button>
              ) : (
                <Button
                  disabled
                  variant="outline"
                  className="rounded-full border-research-border px-5 font-mono text-xs shadow-none"
                >
                  {paper.unavailableLabel}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
      <DialogPrimitive.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex h-dvh w-full flex-col bg-background text-foreground focus:outline-none"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-research-border px-4 py-4 md:px-8">
              <DialogPrimitive.Title className="max-w-4xl text-sm font-medium leading-relaxed md:text-base">
                {selected?.title}
              </DialogPrimitive.Title>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  title={zoomed ? "Fit diagram to screen" : "View at full resolution"}
                  aria-label={zoomed ? "Fit diagram to screen" : "View at full resolution"}
                  onClick={() => setZoomed((value) => !value)}
                >
                  {zoomed ? <ZoomOut /> : <ZoomIn />}
                </Button>
                <DialogPrimitive.Close asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Close diagram"
                    aria-label="Close diagram"
                  >
                    <X />
                  </Button>
                </DialogPrimitive.Close>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-4 md:p-8">
              {selected?.image && (
                <img
                  src={selected.image}
                  alt={`${selected.title} — full resolution architecture`}
                  className={
                    zoomed ? "block h-auto w-auto max-w-none" : "h-full w-full object-contain"
                  }
                />
              )}
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}

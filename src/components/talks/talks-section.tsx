import { Fragment, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  featurePhotos,
  talkEntries,
  talkFilters,
  type TalkEntry,
  type TalkFilter,
} from "./talks-content";

type LightboxItem = {
  image: string;
  caption: string;
  title: string;
  subtitle: string;
  alt: string;
};

function FormattedDescription({ entry }: { entry: TalkEntry }) {
  if (!entry.italicSegments?.length) {
    return <>{entry.description}</>;
  }

  let parts: (string | { italic: string })[] = [entry.description];
  for (const segment of entry.italicSegments) {
    parts = parts.flatMap((part) => {
      if (typeof part !== "string") return [part];
      const index = part.indexOf(segment);
      if (index === -1) return [part];
      const before = part.slice(0, index);
      const after = part.slice(index + segment.length);
      return [...(before ? [before] : []), { italic: segment }, ...(after ? [after] : [])];
    });
  }

  return (
    <>
      {parts.map((part, idx) =>
        typeof part === "string" ? (
          <Fragment key={idx}>{part}</Fragment>
        ) : (
          <em key={idx} className="italic">
            {part.italic}
          </em>
        ),
      )}
    </>
  );
}

export function TalksSection() {
  const [activeFilter, setActiveFilter] = useState<TalkFilter>("ALL");
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const reducedMotion = useReducedMotion();

  const visibleEntries =
    activeFilter === "ALL"
      ? talkEntries
      : talkEntries.filter((entry) => entry.category === activeFilter);

  const openEntryLightbox = (entry: TalkEntry) => {
    if (!entry.photo) return;
    setLightbox({
      image: entry.photo.image,
      caption: entry.photo.caption,
      title: entry.title,
      subtitle: entry.roleLocation,
      alt: entry.photo.alt,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="outreach"
        aria-labelledby="talks-heading"
        className="border-t border-[#E5E5E5] bg-[#FFFFFF] px-6 py-16 text-[#000000] lg:px-[6.5%] lg:py-24"
      >
        <header className="flex flex-col justify-between gap-8 border-b border-[#E5E5E5] pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#666666]">
              OUTREACH // ACADEMIC SERVICE
            </p>
            <h2
              id="talks-heading"
              className="font-display text-4xl uppercase leading-none text-black md:text-5xl"
            >
              TALKS, WORKSHOPS &amp; SERVICE
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-[#666666]">
              Symposium participation, conference presentations, summer schools, and community
              volunteering across the ML/NLP ecosystem.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter talks, workshops, and service"
            className="flex flex-wrap items-center gap-2 self-start lg:self-end"
          >
            {talkFilters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-black text-white"
                      : "border-[#E5E5E5] bg-white text-[#666666] hover:border-black hover:text-black"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="talks-filter-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 30 }
                      }
                      className="absolute inset-0 bg-black"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Upper Feature Spread: Full-Color Editorial Photo Strip */}
        <div
          aria-label="Conference and workshop photography"
          className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-[0.95fr_1.05fr_1.2fr] lg:mt-12 lg:gap-8"
        >
          {featurePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightbox(photo)}
              aria-label={`Open full-resolution photo: ${photo.title}`}
              className="group block cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black focus-visible:ring-offset-4"
            >
              <div
                className={`relative w-full overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] transition-colors duration-200 group-hover:border-black ${photo.frameClassName}`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 flex size-8 items-center justify-center border border-[#E5E5E5] bg-white/95 text-black opacity-0 transition-opacity duration-200 group-hover:border-black group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" />
                </span>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#666666] transition-colors group-hover:text-black">
                {photo.caption}
              </p>
            </button>
          ))}
        </div>

        {/* Lower Interactive Editorial Index: Hairline Ledger with Hover Preview */}
        <div className="mt-14 lg:mt-16">
          <div className="hidden border-b border-[#E5E5E5] pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#666666] lg:grid lg:grid-cols-[140px_minmax(0,1.45fr)_minmax(0,1fr)_auto] lg:gap-8">
            <span>YEAR</span>
            <span>TITLE &amp; DESCRIPTION</span>
            <span>ROLE / LOCATION</span>
            <span>CATEGORY</span>
          </div>

          <ul className="divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
            {visibleEntries.map((entry) => {
              const isHovered = hoveredRowId === entry.id;
              const hasPhoto = Boolean(entry.photo);

              const rowContent = (
                <div className="relative grid grid-cols-1 gap-3 px-2 py-6 transition-colors duration-200 sm:px-3 lg:grid-cols-[140px_minmax(0,1.45fr)_minmax(0,1fr)_auto] lg:items-start lg:gap-8">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                      isHovered ? "text-black" : "text-[#666666]"
                    }`}
                  >
                    {entry.year}
                  </span>

                  <div className="min-w-0">
                    <motion.h3
                      animate={{ x: isHovered && !reducedMotion ? 6 : 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="inline-flex items-center gap-2 text-base font-medium leading-6 text-black"
                    >
                      <span>{entry.title}</span>
                      {hasPhoto && (
                        <ArrowUpRight className="size-3.5 shrink-0 text-[#666666] transition-colors group-hover:text-black" />
                      )}
                    </motion.h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#666666]">
                      <FormattedDescription entry={entry} />
                    </p>
                  </div>

                  <span className="text-sm leading-6 text-[#666666]">{entry.roleLocation}</span>

                  <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <span
                      className={`whitespace-nowrap border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                        isHovered ? "border-black text-black" : "border-[#E5E5E5] text-[#666666]"
                      }`}
                    >
                      {entry.category}
                    </span>
                  </div>

                  <AnimatePresence>
                    {entry.photo && isHovered && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 z-20 hidden w-48 -translate-y-1/2 border border-black bg-white p-1.5 shadow-lg xl:block"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAFAFA]">
                          <img
                            src={entry.photo.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-1.5 truncate font-mono text-[8px] uppercase tracking-[0.08em] text-[#666666]">
                          {entry.photo.caption}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );

              return (
                <li
                  key={entry.id}
                  onMouseEnter={() => setHoveredRowId(entry.id)}
                  onMouseLeave={() =>
                    setHoveredRowId((current) => (current === entry.id ? null : current))
                  }
                  onFocusCapture={() => setHoveredRowId(entry.id)}
                  onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setHoveredRowId((current) => (current === entry.id ? null : current));
                    }
                  }}
                  className={`group relative transition-colors duration-200 ${
                    isHovered ? "border-b-black bg-[#FAFAFA]" : "bg-white"
                  }`}
                >
                  {hasPhoto ? (
                    <button
                      type="button"
                      onClick={() => openEntryLightbox(entry)}
                      aria-label={`Inspect photo for ${entry.title}`}
                      className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
                    >
                      {rowContent}
                    </button>
                  ) : (
                    <div>{rowContent}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Full-Resolution Photo Lightbox */}
        <DialogPrimitive.Root
          open={Boolean(lightbox)}
          onOpenChange={(open) => {
            if (!open) setLightbox(null);
          }}
        >
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-white" />
            <DialogPrimitive.Content
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex h-dvh w-full flex-col bg-white text-black focus:outline-none"
            >
              <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E5E5E5] px-6 py-4 lg:px-8">
                <div className="min-w-0">
                  <DialogPrimitive.Title className="truncate font-mono text-xs uppercase tracking-[0.08em] text-black">
                    {lightbox?.caption}
                  </DialogPrimitive.Title>
                  {lightbox?.subtitle && (
                    <p className="mt-1 truncate text-xs text-[#666666]">{lightbox.subtitle}</p>
                  )}
                </div>
                <DialogPrimitive.Close asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close photo lightbox"
                    className="shrink-0 rounded-full border border-[#E5E5E5] text-black hover:border-black hover:bg-black hover:text-white"
                  >
                    <X />
                  </Button>
                </DialogPrimitive.Close>
              </header>
              {lightbox && (
                <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-8">
                  <img
                    src={lightbox.image}
                    alt={lightbox.alt}
                    className="max-h-full max-w-full border border-[#E5E5E5] object-contain"
                  />
                </div>
              )}
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      </section>
    </MotionConfig>
  );
}

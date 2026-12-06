import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { papers, type Paper } from "./papers";
import { advanceCarousel, carouselOffset, type CarouselDirection } from "./carousel-motion";

type InsightHandlers = {
  activeInsight: number | null;
  onHover: (index: number | null) => void;
  onToggle: (index: number) => void;
};

function PaperPreview({ paper, eager = false }: { paper: Paper; eager?: boolean }) {
  if (!paper.image) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-research-preview p-5 text-left md:p-8">
        <span className="font-mono text-[10px] leading-relaxed md:text-xs">
          MANUSCRIPT UNDER REVIEW // 2026
        </span>
        <div className="font-display text-3xl uppercase leading-[0.95] md:text-5xl">
          Same Evidence.
          <br />
          Different Verdicts.
        </div>
        <span className="font-mono text-[10px] uppercase leading-relaxed md:text-xs">
          Evidence / Reasoning / Verdict Assignment
        </span>
      </div>
    );
  }

  return (
    <img
      src={paper.image}
      alt={`${paper.title} — architecture diagram`}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className="h-full w-full object-contain p-4"
    />
  );
}

function PaperInspector({ paper, handlers }: { paper: Paper; handlers: InsightHandlers }) {
  return (
    <div className="flex h-full flex-col">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={paper.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="flex min-h-full flex-col"
        >
          <div className="mb-8 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em]">
            <span>In this paper</span>
            <span className="border border-research-border px-2.5 py-1 text-foreground">
              {paper.status}
            </span>
          </div>

          <h3 className="mb-4 max-w-xl text-2xl font-medium leading-[1.2]">{paper.title}</h3>
          <p className="mb-2 font-mono text-[10px] uppercase leading-relaxed text-research-muted">
            {paper.meta}
          </p>
          <p className="mb-8 font-mono text-[10px] leading-relaxed text-research-muted">
            {paper.authors}
          </p>

          <div className="border-t border-research-border">
            {paper.insights.map((insight, index) => {
              const highlighted = handlers.activeInsight === index;
              return (
                <button
                  key={insight.label}
                  type="button"
                  aria-pressed={highlighted}
                  onMouseEnter={() => handlers.onHover(index)}
                  onMouseLeave={() => handlers.onHover(null)}
                  onFocus={() => handlers.onHover(index)}
                  onBlur={() => handlers.onHover(null)}
                  onClick={() => handlers.onToggle(index)}
                  className={`grid w-full grid-cols-[30px_1fr] gap-3 border-b border-research-border py-5 text-left transition-colors ${
                    highlighted ? "bg-research-preview" : "bg-transparent"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-6 items-center justify-center rounded-full border font-mono text-[10px] ${
                      highlighted
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-research-border text-research-muted"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em]">
                      {insight.label}
                    </span>
                    <span className="block text-sm leading-6 text-research-muted">
                      {insight.text}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-8">
            {paper.href ? (
              <Button
                asChild
                className="h-13 w-full justify-between rounded-none bg-primary px-5 font-mono text-xs uppercase text-primary-foreground shadow-none hover:bg-primary/90"
              >
                <a href={paper.href} target="_blank" rel="noopener noreferrer">
                  Read Paper on arXiv <ArrowUpRight />
                </a>
              </Button>
            ) : (
              <Button
                disabled
                variant="outline"
                className="h-13 w-full rounded-none border-research-border font-mono text-xs uppercase shadow-none"
              >
                {paper.unavailableLabel}
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const AUTO_ADVANCE_MS = 4500;

export function SelectedResearch() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [stageHovered, setStageHovered] = useState(false);
  const [inspectorHovered, setInspectorHovered] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const autoDirection = useRef<CarouselDirection>(1);
  const [inspecting, setInspecting] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [hoveredInsight, setHoveredInsight] = useState<number | null>(null);
  const [pinnedInsight, setPinnedInsight] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const lastWheelAt = useRef(0);
  const dragMoved = useRef(false);
  const scrubMoved = useRef(false);
  const scrubCleanupRef = useRef<(() => void) | null>(null);
  const progressMV = useMotionValue(0);
  const elapsedRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const shouldReduceMotion = useReducedMotion();
  const activePaper = papers[activeIndex] ?? papers[0];
  const activeInsight = hoveredInsight ?? pinnedInsight;
  const autoRunning =
    playing &&
    !stageHovered &&
    !inspectorHovered &&
    !focusInside &&
    !dragging &&
    !scrubbing &&
    !inspecting &&
    !shouldReduceMotion;

  const resetProgress = useCallback(() => {
    elapsedRef.current = 0;
    progressMV.set(0);
  }, [progressMV]);

  const selectPaper = useCallback(
    (index: number) => {
      const normalized = ((index % papers.length) + papers.length) % papers.length;
      resetProgress();
      setActiveIndex(normalized);
    },
    [resetProgress],
  );

  const previous = useCallback(() => {
    resetProgress();
    setActiveIndex((current) => (current - 1 + papers.length) % papers.length);
  }, [resetProgress]);

  const next = useCallback(() => {
    resetProgress();
    setActiveIndex((current) => (current + 1) % papers.length);
  }, [resetProgress]);

  useEffect(() => {
    setHoveredInsight(null);
    setPinnedInsight(null);
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      scrubCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (!autoRunning) return;
    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(100, Math.max(0, now - lastTimestamp));
      lastTimestamp = now;
      elapsedRef.current += dt;

      if (elapsedRef.current >= AUTO_ADVANCE_MS) {
        elapsedRef.current = 0;
        progressMV.set(0);
        const nextState = advanceCarousel(
          activeIndexRef.current,
          autoDirection.current,
          papers.length,
        );
        autoDirection.current = nextState.direction;
        setActiveIndex(nextState.index);
      } else {
        progressMV.set(elapsedRef.current / AUTO_ADVANCE_MS);
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [autoRunning, progressMV]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const isHorizontalSwipe =
        Math.abs(event.deltaX) > 20 && Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const isShiftWheel = event.shiftKey && Math.abs(event.deltaY) > 20;

      if (!isHorizontalSwipe && !isShiftWheel) return;

      event.preventDefault();
      const horizontalDelta = isHorizontalSwipe ? event.deltaX : event.deltaY;

      const now = Date.now();
      if (now - lastWheelAt.current < 350) return;
      lastWheelAt.current = now;
      if (horizontalDelta > 0) next();
      else previous();
    };

    stage.addEventListener("wheel", handleWheel, { passive: false });
    return () => stage.removeEventListener("wheel", handleWheel);
  }, [next, previous]);

  const indexFromClientX = useCallback((clientX: number) => {
    if (!Number.isFinite(clientX)) return null;
    const el = scrubberRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const ratio = Math.max(0, Math.min(0.999999, (clientX - rect.left) / rect.width));
    return Math.floor(ratio * papers.length);
  }, []);

  const handleScrubberPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!Number.isFinite(event.clientX)) return;
    scrubCleanupRef.current?.();

    const startX = event.clientX;
    scrubMoved.current = false;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!Number.isFinite(moveEvent.clientX)) return;
      if (!scrubMoved.current && Math.abs(moveEvent.clientX - startX) <= 6) return;
      if (!scrubMoved.current) {
        scrubMoved.current = true;
        setScrubbing(true);
      }
      const targetIndex = indexFromClientX(moveEvent.clientX);
      if (targetIndex !== null) {
        if (targetIndex !== activeIndexRef.current) selectPaper(targetIndex);
        else resetProgress();
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      scrubCleanupRef.current = null;
    };

    const onPointerUp = () => {
      cleanup();
      setScrubbing(false);
      window.setTimeout(() => {
        scrubMoved.current = false;
      }, 60);
    };

    scrubCleanupRef.current = cleanup;
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  const openInspector = () => {
    setZoomed(false);
    setInspecting(true);
  };

  const insightHandlers: InsightHandlers = {
    activeInsight,
    onHover: setHoveredInsight,
    onToggle: (index) => setPinnedInsight((current) => (current === index ? null : index)),
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 240, damping: 30, mass: 0.85 };

  if (!activePaper) return null;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      onFocusCapture={(event) => {
        try {
          if (event.target instanceof Element && event.target.matches(":focus-visible")) {
            setFocusInside(true);
          }
        } catch {
          // Ignore unsupported selector edge cases in test environments
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false);
      }}
      className="border-t border-research-border bg-background text-foreground"
    >
      <div className="grid lg:grid-cols-[minmax(0,2.05fr)_minmax(320px,1fr)]">
        <div className="min-w-0 px-6 py-16 md:px-10 lg:py-20 lg:pl-[6.5vw] lg:pr-10">
          <header className="border-b border-research-border pb-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-research-muted">
              07 Papers / 2026—2027
            </p>
            <h2
              id="research-heading"
              className="font-display text-4xl uppercase leading-none md:text-5xl"
            >
              Research
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-6 text-research-muted">
              Seven papers across fact verification, multimodal trust, and knowledge graphs. Click a
              paper to inspect.
            </p>
          </header>

          <motion.div
            ref={stageRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Research papers"
            tabIndex={0}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setStageHovered(true);
            }}
            onPointerLeave={() => setStageHovered(false)}
            onPointerDown={() => {
              dragMoved.current = false;
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.08}
            dragMomentum={false}
            dragSnapToOrigin
            onDragStart={() => {
              setDragging(true);
              dragMoved.current = true;
            }}
            onDragEnd={(_, info) => {
              setDragging(false);
              if (info.offset.x <= -50) next();
              else if (info.offset.x >= 50) previous();
              window.setTimeout(() => {
                dragMoved.current = false;
              }, 80);
            }}
            onKeyDown={(event) => {
              if (inspecting) return;
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                previous();
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                next();
              }
            }}
            className="relative h-[390px] cursor-grab touch-pan-y select-none overflow-hidden outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-4 active:cursor-grabbing md:h-[480px]"
          >
            <p aria-live={autoRunning ? "off" : "polite"} className="sr-only">
              Paper {activeIndex + 1} of {papers.length}: {activePaper.title}
            </p>
            {papers.map((paper, index) => {
              const offset = carouselOffset(index, activeIndex, papers.length);
              const distance = Math.abs(offset);
              const isActive = offset === 0;
              const isVisible = distance <= 2;
              const opacity =
                inspecting && !isActive ? 0 : isActive ? 1 : distance === 1 ? 0.65 : 0.35;
              const scale = isActive ? 1 : distance === 1 ? 0.82 : 0.66;
              const blur = isActive ? 0 : distance === 1 ? 1.5 : 4;

              return (
                <motion.button
                  key={paper.title}
                  type="button"
                  aria-label={isActive ? `Inspect diagram: ${paper.title}` : `Show ${paper.title}`}
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => {
                    if (dragMoved.current) return;
                    if (isActive) openInspector();
                    else selectPaper(index);
                  }}
                  initial={false}
                  animate={{
                    left: `${50 + offset * 37}%`,
                    x: "-50%",
                    y: "-50%",
                    scale,
                    opacity: isVisible ? opacity : 0,
                    filter: `blur(${blur}px)`,
                    zIndex: 10 - distance,
                  }}
                  transition={springTransition}
                  className="group absolute top-1/2 block aspect-[16/10] w-[min(76vw,500px)] overflow-hidden rounded-none border border-research-border bg-background p-0 text-foreground shadow-[0_28px_50px_-28px_var(--research-shadow)] lg:w-[min(38vw,520px)]"
                  style={{ pointerEvents: isVisible ? "auto" : "none" }}
                >
                  <PaperPreview paper={paper} />
                  {isActive && (
                    <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-research-border bg-background font-mono text-[10px] uppercase opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      View
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-3 right-3 flex size-8 items-center justify-center border border-research-border bg-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="size-3.5" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>

          <div className="flex items-center gap-2 border-t border-research-border pt-5 md:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={previous}
              aria-label="Previous paper"
              className="shrink-0 rounded-none"
            >
              <ArrowLeft />
            </Button>
            <div
              ref={scrubberRef}
              role="group"
              aria-label="Paper timeline scrubber"
              onPointerDown={handleScrubberPointerDown}
              className="flex min-w-0 flex-1 cursor-ew-resize touch-none items-end gap-1.5 select-none md:gap-2"
            >
              {papers.map((paper, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={paper.shortTitle}
                    type="button"
                    onClick={() => {
                      if (scrubMoved.current) return;
                      selectPaper(index);
                    }}
                    aria-label={`Show paper ${index + 1}: ${paper.shortTitle}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group min-w-0 cursor-pointer py-1 text-left font-mono text-[9px] uppercase transition-all md:text-[10px] ${
                      isActive
                        ? "flex-1 text-black"
                        : "w-6 shrink-0 text-[#666666] hover:text-black md:w-7"
                    }`}
                  >
                    <span className="relative mb-2 block h-[2px] w-full overflow-hidden bg-[#E5E5E5]">
                      {isActive && (
                        <motion.span
                          className="absolute inset-0 origin-left bg-black"
                          style={{ scaleX: shouldReduceMotion ? 1 : progressMV }}
                        />
                      )}
                    </span>
                    <span className="flex items-baseline gap-2 whitespace-nowrap">
                      <span
                        className={
                          isActive
                            ? "font-medium text-black"
                            : "text-[#666666] group-hover:text-black"
                        }
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {isActive && (
                        <span className="truncate normal-case text-[#666666]">
                          {paper.shortTitle}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause automatic carousel" : "Play automatic carousel"}
              title={playing ? "Pause automatic carousel" : "Play automatic carousel"}
              className="shrink-0 rounded-none"
            >
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={next}
              aria-label="Next paper"
              className="shrink-0 rounded-none"
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <aside
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setInspectorHovered(true);
          }}
          onPointerLeave={() => setInspectorHovered(false)}
          className="min-w-0 border-t border-research-border px-6 py-12 md:px-10 lg:border-l lg:border-t-0 lg:px-8 lg:py-20 xl:pr-[6.5vw]"
        >
          <PaperInspector paper={activePaper} handlers={insightHandlers} />
        </aside>
      </div>

      <DialogPrimitive.Root
        open={inspecting}
        onOpenChange={(open) => {
          setInspecting(open);
          if (!open) setZoomed(false);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex h-dvh w-full flex-col bg-background text-foreground focus:outline-none"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-research-border px-4 py-4 md:px-8">
              <DialogPrimitive.Title className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] md:text-xs">
                PAPER {String(activeIndex + 1).padStart(2, "0")} // {activePaper.venue}
              </DialogPrimitive.Title>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={!activePaper.image}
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
                    className="rounded-full border border-research-border"
                  >
                    <X />
                  </Button>
                </DialogPrimitive.Close>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto lg:grid lg:grid-cols-[minmax(0,2.05fr)_minmax(320px,1fr)] lg:overflow-hidden">
              <motion.div
                key={activePaper.title}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={springTransition}
                className="flex min-h-[52vh] items-center justify-center overflow-auto p-4 md:p-8 lg:min-h-0"
              >
                <div
                  className={`relative border border-research-border bg-background shadow-[0_28px_50px_-28px_var(--research-shadow)] ${
                    zoomed ? "inline-block" : "aspect-[16/10] w-full max-w-5xl"
                  }`}
                >
                  {activePaper.image && zoomed ? (
                    <img
                      src={activePaper.image}
                      alt={`${activePaper.title} — full resolution architecture`}
                      className="block h-auto w-auto max-w-none"
                    />
                  ) : (
                    <PaperPreview paper={activePaper} eager />
                  )}
                  <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-4">
                    {activePaper.insights.map((insight, index) => (
                      <button
                        key={insight.label}
                        type="button"
                        aria-label={`Highlight ${insight.label.toLowerCase()}`}
                        aria-pressed={activeInsight === index}
                        onMouseEnter={() => setHoveredInsight(index)}
                        onMouseLeave={() => setHoveredInsight(null)}
                        onFocus={() => setHoveredInsight(index)}
                        onBlur={() => setHoveredInsight(null)}
                        onClick={() =>
                          setPinnedInsight((current) => (current === index ? null : index))
                        }
                        className={`flex size-8 items-center justify-center rounded-full border font-mono text-[10px] shadow-sm transition-colors ${
                          activeInsight === index
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-research-border bg-background text-foreground"
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
              <aside className="min-w-0 border-t border-research-border px-6 py-10 md:px-8 lg:overflow-auto lg:border-l lg:border-t-0">
                <PaperInspector paper={activePaper} handlers={insightHandlers} />
              </aside>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}

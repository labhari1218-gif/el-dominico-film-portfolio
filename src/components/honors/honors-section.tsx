import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { honors, type Honor } from "./honors-content";

function CredentialVisual({ honor }: { honor: Honor }) {
  if (honor.image)
    return (
      <img
        src={honor.image}
        alt={honor.title}
        className="h-full w-full object-contain p-2"
        draggable={false}
      />
    );
  return (
    <div className="flex h-full flex-col justify-between bg-honors-card p-6 text-left">
      <span className="font-mono text-[10px] uppercase text-honors-muted">
        {honor.year} // {honor.issuer}
      </span>
      <span className="font-display text-2xl uppercase leading-tight text-black">
        {honor.title}
      </span>
      <span className="font-mono text-[9px] uppercase text-honors-muted">
        Credential image pending
      </span>
    </div>
  );
}

export function HonorsSection() {
  const [active, setActive] = useState(0);
  const [viewing, setViewing] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const lastWheel = useRef(0);
  const dragged = useRef(false);
  const reduced = useReducedMotion();
  const selected = honors[active];
  const move = (direction: number) =>
    setActive((current) => Math.max(0, Math.min(honors.length - 1, current + direction)));

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const isHorizontalSwipe =
        Math.abs(event.deltaX) > 20 && Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const isShiftWheel = event.shiftKey && Math.abs(event.deltaY) > 20;
      if (!isHorizontalSwipe && !isShiftWheel) return;

      event.preventDefault();
      if (Date.now() - lastWheel.current < 350) return;
      lastWheel.current = Date.now();
      const delta = isHorizontalSwipe ? event.deltaX : event.deltaY;
      setActive((current) =>
        Math.max(0, Math.min(honors.length - 1, current + (delta > 0 ? 1 : -1))),
      );
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  if (!selected) return null;
  const transition = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 140, damping: 24 };

  return (
    <section
      id="honors"
      aria-labelledby="honors-heading"
      className="overflow-x-clip border-t border-[#E5E5E5] bg-[#FFFFFF] py-16 text-[#000000] lg:py-24"
    >
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-5 px-6 lg:px-[6.5%]">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-[10px] uppercase text-[#666666]">
            Recognition // Credentials
          </p>
          <h2
            id="honors-heading"
            className="font-display text-4xl uppercase leading-tight text-black md:text-5xl"
          >
            Honors &amp;
            <br />
            Certifications
          </h2>
        </div>
        <div className="flex shrink-0 gap-3">
          <Button
            variant="outline"
            size="icon"
            disabled={active === 0}
            onClick={() => move(-1)}
            aria-label="Previous milestone"
            className="rounded-full border-[#E5E5E5] bg-transparent text-black shadow-none hover:border-black hover:bg-black hover:text-white"
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            disabled={active === honors.length - 1}
            onClick={() => move(1)}
            aria-label="Next milestone"
            className="rounded-full border-[#E5E5E5] bg-transparent text-black shadow-none hover:border-black hover:bg-black hover:text-white"
          >
            <ArrowRight />
          </Button>
        </div>
      </header>

      <div
        ref={rail}
        role="region"
        aria-label="Honors timeline"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        className="mt-12 outline-none focus-visible:ring-1 focus-visible:ring-black"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.06}
          dragMomentum={false}
          dragSnapToOrigin
          onPointerDown={() => {
            dragged.current = false;
          }}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50) move(info.offset.x < 0 ? 1 : -1);
            window.setTimeout(() => {
              dragged.current = false;
            }, 80);
          }}
          className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          <div className="relative mx-3 h-[320px] overflow-hidden sm:mx-6 md:h-[290px] lg:mx-[6.5%]">
            <motion.div
              animate={{ x: `calc(50% - ${active * 300 + 150}px)` }}
              transition={transition}
              className="absolute left-0 top-0 flex w-full"
            >
              {honors.map((honor, index) => (
                <Button
                  key={honor.title}
                  variant="ghost"
                  aria-label={`Select milestone ${index + 1}: ${honor.title}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => {
                    if (!dragged.current) setActive(index);
                  }}
                  className="block h-auto w-[300px] shrink-0 whitespace-normal rounded-none p-0 text-left text-black hover:bg-transparent hover:text-black"
                >
                  <span
                    className={`block px-6 pb-4 font-mono text-xs uppercase ${index === active ? "text-black" : "text-[#666666]"}`}
                  >
                    {honor.year}
                  </span>
                  <span className="relative block h-px bg-[#E5E5E5]">
                    <span
                      className={`absolute left-6 top-1/2 size-2.5 -translate-y-1/2 transition-colors ${index === active ? "bg-black" : "bg-[#E5E5E5]"}`}
                    />
                  </span>
                  <span
                    className={`block px-6 pt-6 transition-opacity ${index === active ? "opacity-100" : "opacity-55 hover:opacity-85"}`}
                  >
                    <span className="block text-base font-medium leading-6 text-black">
                      {honor.title}
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-[#666666]">
                      {honor.issuer}
                    </span>
                    <span className="mt-3 block text-xs leading-5 text-[#666666]">
                      {honor.description}
                    </span>
                    {honor.credential && (
                      <span className="mt-3 block break-all font-mono text-[9px] font-normal text-[#666666]">
                        ID: {honor.credential}
                      </span>
                    )}
                  </span>
                </Button>
              ))}
            </motion.div>
          </div>
          <div
            className="relative h-[360px] overflow-hidden md:h-[440px]"
            aria-label="Credential gallery"
          >
            {honors.map((honor, index) => {
              const offset = index - active;
              return (
                <motion.div
                  key={honor.title}
                  className="absolute left-1/2 top-10 aspect-square w-[230px] md:w-[280px]"
                  initial={false}
                  animate={{
                    x: `calc(-50% + ${offset * 255}px)`,
                    y: Math.min(Math.abs(offset), 3) ** 2 * 22,
                    rotate: offset * 6,
                    scale: offset === 0 ? 1.05 : 0.92,
                    opacity: Math.abs(offset) > 3 ? 0 : offset === 0 ? 1 : 0.65,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  transition={transition}
                >
                  <Button
                    variant="ghost"
                    aria-label={
                      offset === 0 && honor.image
                        ? `View credential: ${honor.title}`
                        : `Select credential ${index + 1}: ${honor.title}`
                    }
                    tabIndex={Math.abs(offset) > 2 ? -1 : 0}
                    onClick={() => {
                      if (dragged.current) return;
                      if (offset === 0 && honor.image) setViewing(true);
                      else setActive(index);
                    }}
                    className="group relative h-full w-full whitespace-normal rounded-none border border-[#E5E5E5] bg-white p-0 text-black shadow-md transition-all duration-200 hover:-translate-y-2 hover:border-black hover:bg-white hover:text-black"
                  >
                    <CredentialVisual honor={honor} />
                    {honor.image && offset === 0 && (
                      <span className="pointer-events-none absolute bottom-3 right-3 flex size-8 items-center justify-center border border-[#E5E5E5] bg-white/95 text-black shadow-xs transition-colors group-hover:border-black">
                        <Maximize2 className="size-3.5" />
                      </span>
                    )}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        <p aria-live="polite" className="sr-only">
          Milestone {active + 1} of {honors.length}: {selected.title}
        </p>
      </div>

      <Dialog.Root open={viewing} onOpenChange={setViewing}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-white" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col bg-white text-black"
          >
            <header className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] p-6">
              <Dialog.Title className="font-mono text-xs uppercase">{selected.title}</Dialog.Title>
              <Dialog.Close asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close credential"
                  className="rounded-full border border-[#E5E5E5] text-black hover:border-black hover:bg-black hover:text-white"
                >
                  <X />
                </Button>
              </Dialog.Close>
            </header>
            {selected.image && (
              <img
                src={selected.image}
                alt={selected.title}
                className="min-h-0 flex-1 object-contain p-6"
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { honors, type Honor } from "./honors-content";

function CredentialVisual({ honor }: { honor: Honor }) {
  if (honor.image) return <img src={honor.image} alt={honor.title} className="h-full w-full object-contain" draggable={false} />;
  return (
    <div className="flex h-full flex-col justify-between bg-honors-card p-6 text-left">
      <span className="font-mono text-[10px] uppercase text-honors-muted">{honor.year} // {honor.issuer}</span>
      <span className="font-display text-2xl uppercase leading-tight">{honor.title}</span>
      <span className="font-mono text-[9px] uppercase text-honors-muted">Credential image pending</span>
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
  const move = (direction: number) => setActive((current) => Math.max(0, Math.min(honors.length - 1, current + direction)));

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta || event.ctrlKey) return;
      event.preventDefault();
      if (Math.abs(delta) < 12 || Date.now() - lastWheel.current < 350) return;
      lastWheel.current = Date.now();
      setActive((current) => Math.max(0, Math.min(honors.length - 1, current + (delta > 0 ? 1 : -1))));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  if (!selected) return null;
  const transition = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 140, damping: 24 };

  return (
    <section id="honors" aria-labelledby="honors-heading" className="overflow-x-clip bg-honors-background py-16 text-honors-foreground lg:py-24">
      <header className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-end gap-5 px-6 lg:px-12">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-[10px] uppercase text-honors-muted">Recognition // Credentials</p>
          <h2 id="honors-heading" className="font-display text-4xl uppercase leading-tight md:text-5xl">Honors &amp;<br />Certifications</h2>
        </div>
        <div className="flex shrink-0 gap-3">
          <Button variant="outline" size="icon" disabled={active === 0} onClick={() => move(-1)} aria-label="Previous milestone" className="rounded-full border-honors-border bg-transparent text-honors-foreground hover:border-honors-foreground hover:bg-honors-foreground hover:text-honors-background"><ArrowLeft /></Button>
          <Button variant="outline" size="icon" disabled={active === honors.length - 1} onClick={() => move(1)} aria-label="Next milestone" className="rounded-full border-honors-border bg-transparent text-honors-foreground hover:border-honors-foreground hover:bg-honors-foreground hover:text-honors-background"><ArrowRight /></Button>
        </div>
      </header>

      <div ref={rail} role="region" aria-label="Honors timeline" aria-roledescription="carousel" tabIndex={0}
        onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}
        className="mt-12 outline-none focus-visible:ring-1 focus-visible:ring-honors-foreground">
        <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.06} dragMomentum={false}
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 50) move(info.offset.x < 0 ? 1 : -1); window.setTimeout(() => { dragged.current = false; }, 80); }}
          className="cursor-grab touch-pan-y select-none active:cursor-grabbing">
          <div className="relative h-[320px] overflow-hidden md:h-[290px]">
            <motion.div animate={{ x: `calc(50% - ${active * 300 + 150}px)` }} transition={transition} className="absolute left-0 top-0 flex w-full">
              {honors.map((honor, index) => (
                <Button key={honor.title} variant="ghost" aria-label={`Select milestone ${index + 1}: ${honor.title}`} aria-current={index === active ? "true" : undefined}
                  onClick={() => { if (!dragged.current) setActive(index); }}
                  className="block h-auto w-[300px] shrink-0 whitespace-normal rounded-none p-0 text-left text-honors-foreground hover:bg-transparent hover:text-honors-foreground">
                  <span className="block px-6 pb-4 font-mono text-xs uppercase text-honors-muted">{honor.year}</span>
                  <span className="relative block h-px bg-honors-border"><span className={`absolute left-6 top-1/2 size-2.5 -translate-y-1/2 ${index === active ? "bg-honors-foreground" : "bg-honors-border"}`} /></span>
                  <span className={`block px-6 pt-6 transition-opacity ${index === active ? "opacity-100" : "opacity-55"}`}>
                    <span className="block text-base font-medium leading-6">{honor.title}</span>
                    <span className="mt-2 block text-xs leading-5 text-honors-muted">{honor.issuer}</span>
                    <span className="mt-3 block text-xs leading-5 text-honors-muted">{honor.description}</span>
                    {honor.credential && <span className="mt-3 block break-all font-mono text-[9px] font-normal text-honors-muted">ID: {honor.credential}</span>}
                  </span>
                </Button>
              ))}
            </motion.div>
          </div>
          <div className="relative h-[360px] overflow-hidden md:h-[440px]" aria-label="Credential gallery">
            {honors.map((honor, index) => {
              const offset = index - active;
              return <motion.div key={honor.title} className="absolute left-1/2 top-10 aspect-square w-[230px] md:w-[280px]"
                initial={false} animate={{ x: `calc(-50% + ${offset * 255}px)`, y: Math.min(Math.abs(offset), 3) ** 2 * 22, rotate: offset * 6, scale: offset === 0 ? 1.05 : 0.92, opacity: Math.abs(offset) > 3 ? 0 : offset === 0 ? 1 : 0.65, zIndex: 10 - Math.abs(offset) }} transition={transition}>
                <Button variant="ghost" aria-label={offset === 0 && honor.image ? `View credential: ${honor.title}` : `Select credential ${index + 1}: ${honor.title}`} tabIndex={Math.abs(offset) > 2 ? -1 : 0}
                  onClick={() => { if (dragged.current) return; if (offset === 0 && honor.image) setViewing(true); else setActive(index); }}
                  className="group relative h-full w-full whitespace-normal rounded-none border border-honors-border p-0 text-honors-foreground transition-transform hover:-translate-y-2 hover:bg-transparent hover:text-honors-foreground">
                  <CredentialVisual honor={honor} />
                  {honor.image && offset === 0 && <Maximize2 className="absolute bottom-4 right-4 size-4" />}
                </Button>
              </motion.div>;
            })}
          </div>
        </motion.div>
        <p aria-live="polite" className="sr-only">Milestone {active + 1} of 7: {selected.title}</p>
      </div>

      <Dialog.Root open={viewing} onOpenChange={setViewing}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-honors-background" />
          <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col bg-honors-background text-honors-foreground">
            <header className="flex items-center justify-between gap-4 border-b border-honors-border p-6">
              <Dialog.Title className="font-mono text-xs uppercase">{selected.title}</Dialog.Title>
              <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close credential" className="text-honors-foreground hover:bg-honors-border hover:text-honors-foreground"><X /></Button></Dialog.Close>
            </header>
            {selected.image && <img src={selected.image} alt={selected.title} className="min-h-0 flex-1 object-contain p-6" />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
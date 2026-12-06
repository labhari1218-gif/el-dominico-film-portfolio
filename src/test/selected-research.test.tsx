import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SelectedResearch } from "@/components/research/selected-research";
import { papers } from "@/components/research/papers";

describe("SelectedResearch carousel & scrubber", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("auto-advances every 4500ms by default and pauses on Play/Pause toggle", () => {
    let now = 0;
    const rafCallbacks = new Map<number, FrameRequestCallback>();
    let nextId = 1;

    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafCallbacks.set(id, cb);
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafCallbacks.delete(id);
    });

    const flushFrame = (advanceMs: number) => {
      now += advanceMs;
      const entries = [...rafCallbacks.entries()];
      rafCallbacks.clear();
      for (const [, cb] of entries) cb(now);
    };

    render(<SelectedResearch />);

    expect(
      screen.getByRole("button", { name: `Show paper 1: ${papers[0]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    // Step through 4.5s in 50ms increments (below the 100ms dt clamp)
    act(() => {
      for (let i = 0; i < 90; i++) flushFrame(50);
    });

    expect(
      screen.getByRole("button", { name: `Show paper 2: ${papers[1]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    // Pause via toggle button
    const pauseButton = screen.getByRole("button", { name: "Pause automatic carousel" });
    fireEvent.click(pauseButton);
    expect(screen.getByRole("button", { name: "Play automatic carousel" })).toBeInTheDocument();

    act(() => {
      for (let i = 0; i < 100; i++) flushFrame(50);
    });

    expect(
      screen.getByRole("button", { name: `Show paper 2: ${papers[1]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    // Resume via toggle button
    fireEvent.click(screen.getByRole("button", { name: "Play automatic carousel" }));
    act(() => {
      for (let i = 0; i < 90; i++) flushFrame(50);
    });

    expect(
      screen.getByRole("button", { name: `Show paper 3: ${papers[2]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("pauses on stage/inspector hover and resumes on mouse leave", () => {
    let now = 0;
    const rafCallbacks = new Map<number, FrameRequestCallback>();
    let nextId = 1;

    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafCallbacks.set(id, cb);
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafCallbacks.delete(id);
    });

    const flushFrame = (advanceMs: number) => {
      now += advanceMs;
      const entries = [...rafCallbacks.entries()];
      rafCallbacks.clear();
      for (const [, cb] of entries) cb(now);
    };

    render(<SelectedResearch />);
    const stage = screen.getByRole("region", { name: "Research papers" });

    fireEvent.pointerEnter(stage, { pointerType: "mouse" });
    act(() => {
      for (let i = 0; i < 100; i++) flushFrame(50);
    });

    expect(
      screen.getByRole("button", { name: `Show paper 1: ${papers[0]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    fireEvent.pointerLeave(stage);
    act(() => {
      for (let i = 0; i < 90; i++) flushFrame(50);
    });

    expect(
      screen.getByRole("button", { name: `Show paper 2: ${papers[1]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("supports clicking and dragging along the horizontal scrubber bar", () => {
    render(<SelectedResearch />);

    const scrubber = screen.getByRole("group", { name: "Paper timeline scrubber" });
    vi.spyOn(scrubber, "getBoundingClientRect").mockReturnValue({
      left: 0,
      right: 700,
      width: 700,
      top: 0,
      bottom: 30,
      height: 30,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    // Click segment 4
    fireEvent.click(screen.getByRole("button", { name: `Show paper 4: ${papers[3]!.shortTitle}` }));
    expect(
      screen.getByRole("button", { name: `Show paper 4: ${papers[3]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    // Drag along scrubber from x=50 to x=650 (paper 7)
    act(() => {
      scrubber.dispatchEvent(
        new MouseEvent("pointerdown", { clientX: 50, button: 0, bubbles: true }),
      );
      window.dispatchEvent(new MouseEvent("pointermove", { clientX: 650, bubbles: true }));
      window.dispatchEvent(new MouseEvent("pointerup", { clientX: 650, bubbles: true }));
    });

    expect(
      screen.getByRole("button", { name: `Show paper 7: ${papers[6]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("handles horizontal wheel swipes with 350ms cooldown without blocking vertical scroll", () => {
    render(<SelectedResearch />);
    const stage = screen.getByRole("region", { name: "Research papers" });

    // Vertical scroll should not be prevented
    const vertical = new WheelEvent("wheel", { deltaY: 120, deltaX: 0, cancelable: true });
    act(() => {
      stage.dispatchEvent(vertical);
    });
    expect(vertical.defaultPrevented).toBe(false);

    // Sub-threshold horizontal jitter should not be prevented
    const jitter = new WheelEvent("wheel", { deltaX: 10, deltaY: 0, cancelable: true });
    act(() => {
      stage.dispatchEvent(jitter);
    });
    expect(jitter.defaultPrevented).toBe(false);

    // Real horizontal swipe advances once and respects cooldown
    const swipe1 = new WheelEvent("wheel", { deltaX: 35, deltaY: 0, cancelable: true });
    act(() => {
      stage.dispatchEvent(swipe1);
    });
    expect(swipe1.defaultPrevented).toBe(true);
    expect(
      screen.getByRole("button", { name: `Show paper 2: ${papers[1]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");

    const swipe2Immediate = new WheelEvent("wheel", { deltaX: 35, deltaY: 0, cancelable: true });
    act(() => {
      stage.dispatchEvent(swipe2Immediate);
    });
    expect(swipe2Immediate.defaultPrevented).toBe(true);
    expect(
      screen.getByRole("button", { name: `Show paper 2: ${papers[1]!.shortTitle}` }),
    ).toHaveAttribute("aria-current", "true");
  });
});

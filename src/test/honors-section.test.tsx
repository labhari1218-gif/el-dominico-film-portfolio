import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { honors } from "@/components/honors/honors-content";
import { HonorsSection } from "@/components/honors/honors-section";

describe("Honors & Certifications", () => {
  it("wires all seven honors to local PNG credential images in order", () => {
    expect(honors).toHaveLength(7);
    expect(honors.every((honor) => Boolean(honor.image))).toBe(true);
    expect(honors[0]?.image).toContain("Best");
    expect(honors[1]?.image).toContain("MCP");
    expect(honors[2]?.image).toContain("GATE");
    expect(honors[3]?.image).toContain("Deep");
    expect(honors[4]?.image).toContain("Face");
    expect(honors[5]?.image).toContain("JNU");
    expect(honors[6]?.image).toContain("IIT");
  });

  it("renders pure white theme, replaces pending placeholders, and syncs navigation", () => {
    render(<HonorsSection />);

    const section = document.querySelector("#honors");
    expect(section).toHaveClass("bg-[#FFFFFF]", "text-[#000000]", "border-[#E5E5E5]");
    expect(screen.queryByText(/credential image pending/i)).not.toBeInTheDocument();

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(7);

    const nextButton = screen.getByRole("button", { name: "Next milestone" });
    const prevButton = screen.getByRole("button", { name: "Previous milestone" });
    expect(prevButton).toBeDisabled();

    fireEvent.click(nextButton);
    expect(prevButton).not.toBeDisabled();
    expect(
      screen.getByRole("button", { name: /Select milestone 2: Fundamentals of MCP/i }),
    ).toHaveAttribute("aria-current", "true");

    fireEvent.click(screen.getByRole("button", { name: /Select milestone 5:/i }));
    expect(
      screen.getByRole("button", {
        name: /Select milestone 5: Build a Face Recognition Application using Python/i,
      }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("handles horizontal wheel navigation without blocking vertical scroll", () => {
    render(<HonorsSection />);
    const rail = screen.getByRole("region", { name: "Honors timeline" });

    const verticalEvent = new WheelEvent("wheel", { deltaY: 80, deltaX: 0, cancelable: true });
    rail.dispatchEvent(verticalEvent);
    expect(verticalEvent.defaultPrevented).toBe(false);

    const horizontalEvent = new WheelEvent("wheel", { deltaX: 40, deltaY: 0, cancelable: true });
    act(() => {
      rail.dispatchEvent(horizontalEvent);
    });
    expect(horizontalEvent.defaultPrevented).toBe(true);
    expect(
      screen.getByRole("button", { name: /Select milestone 2: Fundamentals of MCP/i }),
    ).toHaveAttribute("aria-current", "true");
  });
});

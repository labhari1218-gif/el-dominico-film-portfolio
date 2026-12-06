import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { TalksSection } from "@/components/talks/talks-section";
import { featurePhotos, talkEntries } from "@/components/talks/talks-content";
import { ContactFooter } from "@/components/footer/contact-footer";
import { SiteNav } from "@/components/navigation/site-nav";

describe("Talks, Workshops & Service", () => {
  it("renders all 3 full-color editorial photos and 9 ledger entries in order", () => {
    render(<TalksSection />);

    expect(featurePhotos).toHaveLength(3);
    expect(talkEntries).toHaveLength(9);

    expect(
      screen.getByRole("heading", { name: /TALKS, WORKSHOPS & SERVICE/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("OUTREACH // ACADEMIC SERVICE")).toBeInTheDocument();

    const gallery = screen.getByLabelText("Conference and workshop photography");
    const galleryImages = within(gallery).getAllByRole("img");
    expect(galleryImages).toHaveLength(3);
    for (const img of galleryImages) {
      expect(img.className).not.toContain("grayscale");
    }

    expect(screen.getByText("WWW 2026 // MULTICHECK & VLM PRESENTATIONS")).toBeInTheDocument();
    expect(
      screen.getByText("INDOML 2025 // POSTER PRESENTATION · BITS PILANI HYDERABAD"),
    ).toBeInTheDocument();
    expect(screen.getByText("INDOML 2024 // SYMPOSIUM · BITS PILANI GOA")).toBeInTheDocument();

    expect(screen.getByText("Volunteer · EMNLP 2025")).toBeInTheDocument();
    expect(screen.getByText("Open Research & Reproducibility")).toBeInTheDocument();
  });

  it("filters entries across ALL, SYMPOSIUMS & WORKSHOPS, and SERVICE & COMMUNITY", () => {
    render(<TalksSection />);

    const symposiumsBtn = screen.getByRole("button", { name: "SYMPOSIUMS & WORKSHOPS" });
    fireEvent.click(symposiumsBtn);
    expect(symposiumsBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("CVIT Summer School")).toBeInTheDocument();
    expect(screen.queryByText("Volunteer · EMNLP 2025")).not.toBeInTheDocument();

    const serviceBtn = screen.getByRole("button", { name: "SERVICE & COMMUNITY" });
    fireEvent.click(serviceBtn);
    expect(serviceBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Volunteer · EMNLP 2025")).toBeInTheDocument();
    expect(screen.queryByText("CVIT Summer School")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "ALL" }));
    expect(screen.getByText("CVIT Summer School")).toBeInTheDocument();
    expect(screen.getByText("Volunteer · EMNLP 2025")).toBeInTheDocument();
  });

  it("opens full-resolution lightbox when clicking feature spread or photo-linked row", () => {
    render(<TalksSection />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Inspect photo for The Web Conference (WWW 2026)",
      }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      within(screen.getByRole("dialog")).getByText("WWW 2026 // MULTICHECK & VLM PRESENTATIONS"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close photo lightbox" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("SiteNav", () => {
  it("opens editorial drawer with 7 numbered links, Download CV, and Escape close", () => {
    render(<SiteNav />);

    const toggle = screen.getByRole("button", { name: "Open navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    const drawer = screen.getByRole("dialog", { name: "Site navigation" });
    expect(within(drawer).getByText("01")).toBeInTheDocument();
    expect(within(drawer).getByRole("link", { name: /01.*HOME/i })).toHaveAttribute(
      "href",
      "#hero",
    );
    expect(within(drawer).getByRole("link", { name: /02.*ABOUT/i })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(within(drawer).getByRole("link", { name: /03.*RESEARCH/i })).toHaveAttribute(
      "href",
      "#research",
    );
    expect(within(drawer).getByRole("link", { name: /04.*EDUCATION & TEACHING/i })).toHaveAttribute(
      "href",
      "#education",
    );
    expect(
      within(drawer).getByRole("link", { name: /05.*HONORS & CERTIFICATIONS/i }),
    ).toHaveAttribute("href", "#honors");
    expect(
      within(drawer).getByRole("link", { name: /06.*TALKS, WORKSHOPS & SERVICE/i }),
    ).toHaveAttribute("href", "#outreach");
    expect(within(drawer).getByRole("link", { name: /07.*CONTACT/i })).toHaveAttribute(
      "href",
      "#contact",
    );

    const cvLink = within(drawer).getByRole("link", { name: /Download CV/i });
    expect(cvLink).toHaveAttribute("href", "/Gaurav_Kumar_CV.pdf");
    expect(cvLink).toHaveAttribute("download", "Gaurav_Kumar_CV.pdf");
    expect(cvLink).toHaveAttribute("target", "_blank");

    expect(within(drawer).getByRole("link", { name: "X" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

describe("ContactFooter", () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  beforeAll(() => {
    globalThis.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
  });

  afterAll(() => {
    globalThis.IntersectionObserver = originalIntersectionObserver;
  });

  it("renders stark black 3-column footer with clipboard copy, CV download, and signature wordmark", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<ContactFooter />);

    const footer = screen.getByRole("contentinfo", { name: "Contact and footer" });
    expect(footer).toHaveClass("bg-[#0A0A0A]", "text-white");
    expect(
      screen.getByText("CONTACT // OPEN TO RESEARCH COLLABORATIONS & SPEAKING"),
    ).toBeInTheDocument();
    expect(screen.getByText(/LET.S BUILD TRUSTWORTHY AI\./i)).toBeInTheDocument();

    const emailLink = screen.getByRole("link", { name: "gaurav22@iiserb.ac.in" });
    expect(emailLink).toHaveAttribute("href", "mailto:gaurav22@iiserb.ac.in");

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copy Email/i }));
    });
    expect(writeText).toHaveBeenCalledWith("gaurav22@iiserb.ac.in");
    expect(screen.getByText("COPIED ✓")).toBeInTheDocument();

    const cvLink = screen.getByRole("link", { name: /Download CV/i });
    expect(cvLink).toHaveAttribute("href", "/Gaurav_Kumar_CV.pdf");
    expect(cvLink).toHaveAttribute("download", "Gaurav_Kumar_CV.pdf");

    expect(screen.getByRole("button", { name: /Back to Top/i })).toBeInTheDocument();
    expect(screen.getByText("IISER BHOPAL · BHOPAL, INDIA")).toBeInTheDocument();
    expect(screen.getByText("GAURAV KUMAR")).toBeInTheDocument();
    expect(screen.getByText("© 2026 GAURAV KUMAR")).toBeInTheDocument();
    expect(screen.getByText("ENGINEERED FOR TRUTHFUL AI")).toBeInTheDocument();
  });
});

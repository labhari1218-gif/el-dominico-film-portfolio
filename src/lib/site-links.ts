export function publicAsset(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, "")}`;
}

export const CV_HREF = publicAsset("Gaurav_Kumar_CV.pdf");
export const CV_FILENAME = "Gaurav_Kumar_CV.pdf";
export const CONTACT_EMAIL = "gaurav22@iiserb.ac.in";

export const SOCIAL_LINKS = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=J05bU5YAAAAJ&hl=en" },
  { label: "GitHub", href: "https://github.com/gauravkumar62024" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gaurav-kumar-31b2b3162/" },
  { label: "X / Twitter", href: "#" },
] as const;

export const NAV_SECTIONS = [
  { number: "01", label: "HOME", href: "#hero" },
  { number: "02", label: "ABOUT", href: "#about" },
  { number: "03", label: "RESEARCH", href: "#research" },
  { number: "04", label: "EDUCATION & TEACHING", href: "#education" },
  { number: "05", label: "HONORS & CERTIFICATIONS", href: "#honors" },
  { number: "06", label: "TALKS, WORKSHOPS & SERVICE", href: "#outreach" },
  { number: "07", label: "CONTACT", href: "#contact" },
] as const;

export function scrollToSection(href: string) {
  if (!href.startsWith("#") || typeof document === "undefined") return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (typeof target.scrollIntoView === "function") {
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
}

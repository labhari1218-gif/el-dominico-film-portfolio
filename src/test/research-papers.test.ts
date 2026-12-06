import { describe, expect, it } from "vitest";
import { papers } from "@/components/research/papers";

describe("Supplied research publications", () => {
  it("keeps all seven papers in the supplied order", () => {
    expect(papers).toHaveLength(7);
    expect(papers.map((paper) => paper.title.split(":")[0])).toEqual([
      "Relevance Is Not Admissibility",
      "Entailed Opinion Matters",
      "MultiCheck",
      "On VLMs for Diverse Tasks in Multimodal Meme Classification",
      "SEEK",
      "Fact Verification over Knowledge Graphs",
      "Same Evidence, Different Verdicts",
    ]);
  });
  it("only enables the four supplied publication URLs", () => {
    expect(papers.map((paper) => paper.href)).toEqual([
      null,
      "https://arxiv.org/abs/2505.15050",
      "https://arxiv.org/abs/2508.05097",
      "https://arxiv.org/abs/2505.20937",
      "https://arxiv.org/abs/2605.26755",
      null,
      null,
    ]);
  });
  it("reserves the seventh paper for the manuscript fallback", () => {
    expect(papers.filter((paper) => paper.image === null).map((paper) => paper.title)).toEqual([
      "Same Evidence, Different Verdicts: Separating Reasoning from Verdict Assignment in Fact Verification",
    ]);
  });
  it("gives every paper three synchronized inspector insights and the supplied status", () => {
    expect(papers.map((paper) => paper.status)).toEqual([
      "ACCEPTED",
      "ACCEPTED",
      "ACCEPTED",
      "ACCEPTED",
      "UNDER REVIEW",
      "UNDER REVIEW",
      "UNDER REVIEW",
    ]);
    for (const paper of papers) {
      expect(paper.insights).toHaveLength(3);
      expect(paper.insights.map((insight) => insight.label)).toHaveLength(3);
    }
  });
  it("keeps the supplied headline metrics attached to the correct papers", () => {
    expect(papers[1]?.insights[2]?.text).toContain("+28.6% macro-F1");
    expect(papers[2]?.insights[2]?.text).toContain("0.84 weighted F1");
    expect(papers[5]?.insights[2]?.text).toContain("93.54%");
    expect(papers[5]?.insights[2]?.text).toContain("72% fewer tokens");
  });
});

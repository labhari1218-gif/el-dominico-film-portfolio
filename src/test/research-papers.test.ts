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
});

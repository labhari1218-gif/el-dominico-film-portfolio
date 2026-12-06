import { describe, expect, it } from "vitest";
import { education, teaching } from "@/components/education/education-content";

describe("Academic training", () => {
  it("keeps the supplied PhD period and CPI", () => {
    expect(education[0].period).toBe("2022 – PRESENT");
    expect(education[0].cpi).toBe("8.00/10");
  });
  it("keeps the supplied M.Tech period and CPI", () => {
    expect(education[1].period).toBe("2020 – 2022");
    expect(education[1].cpi).toBe("8.2/9");
  });
  it("keeps the supplied B.Tech period and CPI", () => {
    expect(education[2].period).toBe("2015 – 2019");
    expect(education[2].cpi).toBe("8.11/10");
  });
  it("counts seven course offerings, including two NLP offerings", () => {
    expect(teaching).toHaveLength(6);
    expect(teaching[3].offerings).toBe(2);
    expect(teaching.reduce((total, course) => total + course.offerings, 0)).toBe(7);
  });
});
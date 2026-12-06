import { describe, expect, it } from "vitest";
import { advanceCarousel, carouselOffset, type CarouselDirection } from "@/components/research/carousel-motion";

describe("Research automatic rotation", () => {
  it("moves through all seven papers and reverses from right to left", () => {
    let index = 0;
    let direction: CarouselDirection = 1;
    const visited = [index];
    for (let step = 0; step < 12; step++) {
      const next = advanceCarousel(index, direction, 7);
      index = next.index;
      direction = next.direction;
      visited.push(index);
    }
    expect(visited).toEqual([0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0]);
  });
  it("keeps papers on both sides at either end", () => {
    expect(carouselOffset(6, 0, 7)).toBe(-1);
    expect(carouselOffset(1, 0, 7)).toBe(1);
    expect(carouselOffset(5, 6, 7)).toBe(-1);
    expect(carouselOffset(0, 6, 7)).toBe(1);
  });
});
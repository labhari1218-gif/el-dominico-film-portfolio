export type CarouselDirection = -1 | 1;

export function advanceCarousel(index: number, direction: CarouselDirection, count: number) {
  if (count < 2) return { index: 0, direction };
  const nextDirection = index >= count - 1 ? -1 : index <= 0 ? 1 : direction;
  return { index: index + nextDirection, direction: nextDirection as CarouselDirection };
}

export function carouselOffset(index: number, activeIndex: number, count: number) {
  const offset = (index - activeIndex + count) % count;
  return offset > count / 2 ? offset - count : offset;
}
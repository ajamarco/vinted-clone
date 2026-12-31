import { getItemPath, getPublicIdFromSegment } from "@/lib/listings/item-path";

const CODE = "9f3a7c21b84e";

describe("getItemPath", () => {
  it.each([
    ["Linen Blazer — Cream", "linen-blazer-cream"],
    ["AirPods (3rd Gen)", "airpods-3rd-gen"],
    ["Beginner's Kit", "beginners-kit"],
    ["Café Crème", "cafe-creme"],
  ])("makes a slug from %s", (title, slug) => {
    expect(getItemPath(CODE, title)).toBe(`/items/${CODE}-${slug}`);
  });

  it("uses the code alone when the title gives no slug", () => {
    expect(getItemPath(CODE, "!!!")).toBe(`/items/${CODE}`);
  });
});

describe("getPublicIdFromSegment", () => {
  it.each([CODE, `${CODE}-floral-midi-dress`, `${CODE}-`])(
    "reads the code from %s",
    (segment) => {
      expect(getPublicIdFromSegment(segment)).toBe(CODE);
    },
  );

  it.each([
    "1",
    "abc",
    `${CODE}a`,
    CODE.toUpperCase(),
    CODE.slice(1),
    `dress-${CODE}`,
  ])("rejects %s", (segment) => {
    expect(getPublicIdFromSegment(segment)).toBeNull();
  });
});

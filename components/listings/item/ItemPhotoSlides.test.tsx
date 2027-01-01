import { fireEvent, render, screen, within } from "@testing-library/react";

import { ItemPhotoSlides } from "@/components/listings/item/ItemPhotoSlides";

const SLIDES = [1, 2, 3].map((number) => ({
  url: `/photo${number}.webp`,
  alt: `Photo ${number}`,
}));

const activeDots = (container: HTMLElement): (string | null)[] =>
  Array.from(container.querySelectorAll("[data-active]")).map((dot) =>
    dot.getAttribute("data-active"),
  );

describe("ItemPhotoSlides", () => {
  it("shows every photo in order, with one dot each", () => {
    const { container } = render(<ItemPhotoSlides slides={SLIDES} />);

    expect(
      within(screen.getByRole("list", { name: "Item photos" }))
        .getAllByRole("img")
        .map((image) => image.getAttribute("alt")),
    ).toEqual(["Photo 1", "Photo 2", "Photo 3"]);
    expect(activeDots(container)).toEqual(["true", "false", "false"]);
  });

  it("moves the filled dot to the photo scrolled to", () => {
    const { container } = render(<ItemPhotoSlides slides={SLIDES} />);
    const row = screen.getByRole("list", { name: "Item photos" });

    // jsdom has no layout, so the photo positions are set by hand.
    within(row)
      .getAllByRole("listitem")
      .forEach((item, index) => {
        Object.defineProperty(item, "offsetLeft", { value: index * 300 });
      });
    fireEvent.scroll(row, { target: { scrollLeft: 310 } });

    expect(activeDots(container)).toEqual(["false", "true", "false"]);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";

import { ItemGallery } from "@/components/listings/item/ItemGallery";

// The phone row has its own tests. Without CSS, it would double every photo here.
jest.mock("@/components/listings/item/ItemPhotoSlides", () => ({
  ItemPhotoSlides: ({ slides }: { slides: { alt: string }[] }) => (
    <p>{slides.length} photos to swipe</p>
  ),
}));

const TITLE = "Floral Midi Dress";
const PHOTOS = [1, 2, 3, 4, 5].map((number) => ({
  url: `/photo${number}.webp`,
  alt: null,
}));

const thumbnail = (number: number): HTMLElement =>
  screen.getByRole("button", { name: `Show photo ${number} of 5` });

const largePhoto = (number: number): HTMLElement | null =>
  screen.queryByRole("img", { name: `${TITLE}, photo ${number} of 5` });

describe("ItemGallery", () => {
  it("shows a single photo with its alt text and no thumbnails", () => {
    render(
      <ItemGallery
        title={TITLE}
        photos={[{ url: "/image001.webp", alt: "Dress from the front" }]}
        badge={null}
      />,
    );

    expect(
      screen.getByRole("img", { name: "Dress from the front" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Show photo/ }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/photos to swipe/)).not.toBeInTheDocument();
    expect(screen.queryByText("New")).not.toBeInTheDocument();
    expect(screen.queryByText("Sale")).not.toBeInTheDocument();
  });

  it("uses the title when a single photo has no alt text", () => {
    render(
      <ItemGallery
        title={TITLE}
        photos={[{ url: "/image001.webp", alt: null }]}
        badge={null}
      />,
    );

    expect(screen.getByRole("img", { name: TITLE })).toBeInTheDocument();
  });

  it("shows the main photo and four thumbnails for five photos", () => {
    render(<ItemGallery title={TITLE} photos={PHOTOS} badge={null} />);

    expect(largePhoto(1)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Show photo/ })).toHaveLength(
      4,
    );
    expect(screen.getByText("5 photos to swipe")).toBeInTheDocument();
  });

  it("swaps a thumbnail with the large photo, and back again", () => {
    render(<ItemGallery title={TITLE} photos={PHOTOS} badge="new" />);

    const second = thumbnail(3);
    fireEvent.click(second);

    expect(largePhoto(3)).toBeInTheDocument();
    // The main photo takes the place of the chosen one.
    expect(second).toHaveAccessibleName("Show photo 1 of 5");
    expect(screen.getByText("New")).toBeInTheDocument();

    fireEvent.click(thumbnail(5));
    fireEvent.click(thumbnail(1));

    expect(largePhoto(1)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Show photo/ })).toHaveLength(
      4,
    );
  });

  it.each([
    ["new", "New"],
    ["sale", "Sale"],
  ] as const)("shows the %s badge", (badge, label) => {
    render(<ItemGallery title={TITLE} photos={[]} badge={badge} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("says when there is no photo", () => {
    render(<ItemGallery title={TITLE} photos={[]} badge={null} />);

    expect(screen.getByText("No photo")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});

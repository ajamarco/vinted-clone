import { render, screen } from "@testing-library/react";

import { ItemGallery } from "@/components/listings/item/ItemGallery";

const TITLE = "Floral Midi Dress";

describe("ItemGallery", () => {
  it("shows the photo with its alt text", () => {
    render(
      <ItemGallery
        title={TITLE}
        photo={{ url: "/image001.webp", alt: "Dress from the front" }}
        badge={null}
      />,
    );

    expect(
      screen.getByRole("img", { name: "Dress from the front" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("New")).not.toBeInTheDocument();
    expect(screen.queryByText("Sale")).not.toBeInTheDocument();
  });

  it("uses the title when the photo has no alt text", () => {
    render(
      <ItemGallery
        title={TITLE}
        photo={{ url: "/image001.webp", alt: null }}
        badge={null}
      />,
    );

    expect(screen.getByRole("img", { name: TITLE })).toBeInTheDocument();
  });

  it.each([
    ["new", "New"],
    ["sale", "Sale"],
  ] as const)("shows the %s badge", (badge, label) => {
    render(<ItemGallery title={TITLE} photo={null} badge={badge} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("says when there is no photo", () => {
    render(<ItemGallery title={TITLE} photo={null} badge={null} />);

    expect(screen.getByText("No photo")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});

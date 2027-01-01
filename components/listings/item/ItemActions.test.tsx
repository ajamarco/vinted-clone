import { render, screen } from "@testing-library/react";

import { ItemActions } from "@/components/listings/item/ItemActions";

describe("ItemActions", () => {
  it.each(["Buy now", "Save this item", "Make an offer"])(
    "shows the %s button",
    (name) => {
      render(<ItemActions />);

      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    },
  );
});

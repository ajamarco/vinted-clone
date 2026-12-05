import { render, screen } from "@testing-library/react";

import { FieldErrorPopover } from "@/components/auth/FieldErrorPopover";

describe("FieldErrorPopover", () => {
  it("shows the message with the id the field points to", () => {
    const { container } = render(
      <FieldErrorPopover
        id="email-error"
        message="Enter a valid email."
        isVisible
      />,
    );

    expect(screen.getByText("Enter a valid email.")).toBeInTheDocument();
    expect(container.querySelector("#email-error")).toHaveAttribute(
      "data-state",
      "visible",
    );
  });

  it("keeps the message in the page when hidden", () => {
    const { container } = render(
      <FieldErrorPopover
        id="email-error"
        message="Enter a valid email."
        isVisible={false}
      />,
    );

    expect(container.querySelector("#email-error")).toHaveAttribute(
      "data-state",
      "hidden",
    );
    expect(screen.getByText("Enter a valid email.")).toBeInTheDocument();
  });
});

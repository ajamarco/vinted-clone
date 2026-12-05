import { fireEvent, render, screen } from "@testing-library/react";

import { EmailField } from "@/components/auth/EmailField";

describe("EmailField", () => {
  it("is a labelled email field with no error by default", () => {
    render(<EmailField id="email" />);

    const field = screen.getByLabelText("Email");

    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("name", "email");
    expect(field).not.toHaveAttribute("aria-invalid");
  });

  it("shows the error and links it to the field", () => {
    render(<EmailField id="email" error="Enter a valid email address." />);

    const field = screen.getByLabelText("Email");

    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Enter a valid email address.");
  });

  it("starts with the given value", () => {
    render(<EmailField id="email" defaultValue="you@example.com" />);

    expect(screen.getByLabelText("Email")).toHaveValue("you@example.com");
  });
});

describe("EmailField error balloon", () => {
  const getBalloon = (): HTMLElement | null =>
    document.querySelector("#email-error");

  it("hides when the user starts typing but stays described", () => {
    render(<EmailField id="email" error="Enter a valid email address." />);
    expect(getBalloon()).toHaveAttribute("data-state", "visible");

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "a" },
    });

    expect(getBalloon()).toHaveAttribute("data-state", "hidden");
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Enter a valid email address.",
    );
  });

  it("shows again after a new submit with the same message", () => {
    const { rerender } = render(
      <EmailField
        id="email"
        error="Enter a valid email address."
        errorToken={{}}
      />,
    );
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "a" },
    });
    expect(getBalloon()).toHaveAttribute("data-state", "hidden");

    rerender(
      <EmailField
        id="email"
        error="Enter a valid email address."
        errorToken={{}}
      />,
    );

    expect(getBalloon()).toHaveAttribute("data-state", "visible");
  });
});

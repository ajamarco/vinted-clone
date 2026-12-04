import { fireEvent, render, screen } from "@testing-library/react";

import { PasswordInput } from "@/components/auth/PasswordInput";

const renderPasswordInput = () =>
  render(
    <>
      <label htmlFor="password">Password</label>
      <PasswordInput
        id="password"
        name="password"
        autoComplete="current-password"
        placeholder="Your password"
      />
    </>,
  );

describe("PasswordInput", () => {
  it("hides the password by default", () => {
    renderPasswordInput();

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
    expect(
      screen.getByRole("button", { name: "Show password" }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("shows and hides the password with the toggle button", () => {
    renderPasswordInput();

    fireEvent.click(screen.getByRole("button", { name: "Show password" }));

    expect(screen.getByLabelText("Password")).toHaveAttribute("type", "text");
    expect(
      screen.getByRole("button", { name: "Hide password" }),
    ).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));

    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("passes the name, autocomplete and placeholder to the field", () => {
    renderPasswordInput();

    const field = screen.getByLabelText("Password");

    expect(field).toHaveAttribute("name", "password");
    expect(field).toHaveAttribute("autocomplete", "current-password");
    expect(field).toHaveAttribute("placeholder", "Your password");
  });
});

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

  it("shows an error and links it to the field", () => {
    render(
      <>
        <label htmlFor="password">Password</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          error="Use at least 8 characters."
        />
      </>,
    );

    const field = screen.getByLabelText("Password");

    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Use at least 8 characters.");
  });

  it("describes the field with both the error and the hint", () => {
    render(
      <>
        <label htmlFor="password">Password</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          error="Choose a stronger password."
          aria-describedby="hint"
        />
        <p id="hint">Use at least 8 characters.</p>
      </>,
    );

    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Choose a stronger password. Use at least 8 characters.",
    );
  });

  it("is not marked invalid without an error", () => {
    renderPasswordInput();

    expect(screen.getByLabelText("Password")).not.toHaveAttribute(
      "aria-invalid",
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

describe("PasswordInput error balloon", () => {
  it("hides when the user starts typing", () => {
    render(
      <>
        <label htmlFor="password">Password</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          error="Choose a stronger password."
        />
      </>,
    );
    const balloon = document.querySelector("#password-error");
    expect(balloon).toHaveAttribute("data-state", "visible");

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "a" },
    });

    expect(balloon).toHaveAttribute("data-state", "hidden");
  });
});

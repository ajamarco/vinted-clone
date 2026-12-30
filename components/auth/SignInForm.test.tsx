import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { SignInForm } from "@/components/auth/SignInForm";
import { signIn } from "@/lib/auth/actions";

jest.mock("@/lib/auth/actions", () => ({ signIn: jest.fn() }));

const signInMock = jest.mocked(signIn);

const submitForm = async (): Promise<void> => {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "you@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "wrong-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  await screen.findByRole("button", { name: "Sign in" });
};

describe("SignInForm", () => {
  beforeEach(() => {
    signInMock.mockReset();
  });

  it("sends the entered email and password to the sign in action", async () => {
    signInMock.mockResolvedValue(undefined);
    render(<SignInForm />);

    await submitForm();

    expect(signInMock).toHaveBeenCalledTimes(1);
    const formData = signInMock.mock.calls[0]?.[1];
    expect(formData?.get("email")).toBe("you@example.com");
    expect(formData?.get("password")).toBe("wrong-password");
  });

  it("shows no alert before anything is submitted", () => {
    render(<SignInForm />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the alert and keeps the email when the sign in fails", async () => {
    signInMock.mockResolvedValue({
      message: "That email and password don't match. Check them and try again.",
      email: "you@example.com",
    });
    render(<SignInForm />);

    await submitForm();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "That email and password don't match. Check them and try again.",
    );
    expect(screen.getByLabelText("Email")).toHaveValue("you@example.com");
  });

  it("shows field errors next to the fields", async () => {
    signInMock.mockResolvedValue({
      errors: {
        email: ["Enter your email address."],
        password: ["Enter your password."],
      },
      email: "",
    });
    render(<SignInForm />);

    await submitForm();
    await screen.findByText("Enter your email address.");

    expect(await screen.findByLabelText("Email")).toHaveAccessibleDescription(
      "Enter your email address.",
    );
    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription(
      "Enter your password.",
    );
  });

  it("sends next on every attempt", async () => {
    signInMock.mockResolvedValue({ message: "No", email: "you@example.com" });
    render(<SignInForm next="/sell" />);

    await submitForm();
    await screen.findByRole("alert");
    await submitForm();

    await waitFor(() => expect(signInMock).toHaveBeenCalledTimes(2));
    expect(signInMock.mock.calls[1]?.[1]?.get("next")).toBe("/sell");
  });

  it("keeps the forgot password link", () => {
    render(<SignInForm />);

    expect(
      screen.getByRole("link", { name: "Forgot password?" }),
    ).toBeInTheDocument();
  });
});

import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { SignOutButton } from "@/components/layout/SignOutButton";
import { signOut } from "@/lib/auth/actions";

jest.mock("@/lib/auth/actions", () => ({ signOut: jest.fn() }));

describe("SignOutButton", () => {
  it("is a button labelled Sign out", () => {
    render(<SignOutButton className="nav-link" />);

    expect(screen.getByRole("button", { name: "Sign out" })).toHaveClass(
      "nav-link",
    );
  });

  it("runs the sign out action when pressed", async () => {
    render(<SignOutButton className="nav-link" />);

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
  });
});

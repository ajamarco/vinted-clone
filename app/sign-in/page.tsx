import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { SignInForm } from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign in — Wontid",
};

const SignInPage = (): ReactElement => {
  return (
    <AuthFrame
      eyebrow="Welcome back"
      title="Good to see you again."
      lede="Sign in to pick up your saved pieces, offers and listings."
    >
      <AuthCard
        id="sign-in-title"
        heading="Sign in"
        switchPrompt="New to Wontid?"
        switchLinkLabel="Create an account"
        switchHref="/sign-up"
      >
        <SignInForm />
      </AuthCard>
    </AuthFrame>
  );
};

export default SignInPage;

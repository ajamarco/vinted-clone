import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { SignUpForm } from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Create your account — Wontid",
};

const SignUpPage = (): ReactElement => {
  return (
    <AuthFrame
      eyebrow="Join Wontid"
      title="Start your second-hand wardrobe."
      lede="Create an account with your email to buy, sell and save pre-loved pieces."
    >
      <AuthCard
        id="sign-up-title"
        heading="Create your account"
        switchPrompt="Already have an account?"
        switchLinkLabel="Sign in"
        switchHref="/sign-in"
      >
        <SignUpForm />
      </AuthCard>
    </AuthFrame>
  );
};

export default SignUpPage;

import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { getAllowedRedirectPath } from "@/lib/auth/redirect-paths";

export const metadata: Metadata = {
  title: "Create your account — Wontid",
};

type SignUpPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

const SignUpPage = async ({
  searchParams,
}: SignUpPageProps): Promise<ReactElement> => {
  const next = getAllowedRedirectPath((await searchParams).next);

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
        switchHref={next ? `/sign-in?next=${next}` : "/sign-in"}
      >
        <SignUpForm next={next ?? undefined} />
      </AuthCard>
    </AuthFrame>
  );
};

export default SignUpPage;

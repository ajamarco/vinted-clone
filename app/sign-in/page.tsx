import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { SignInForm } from "@/components/auth/SignInForm";
import { getAllowedRedirectPath } from "@/lib/auth/redirect-paths";

export const metadata: Metadata = {
  title: "Sign in — Wontid",
};

type SignInPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

const SignInPage = async ({
  searchParams,
}: SignInPageProps): Promise<ReactElement> => {
  const next = getAllowedRedirectPath((await searchParams).next);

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
        switchHref={next ? `/sign-up?next=${next}` : "/sign-up"}
      >
        <SignInForm next={next ?? undefined} />
      </AuthCard>
    </AuthFrame>
  );
};

export default SignInPage;

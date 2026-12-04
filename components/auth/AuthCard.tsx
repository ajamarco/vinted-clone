import type { ReactElement, ReactNode } from "react";
import Link from "next/link";

type AuthCardProps = {
  id: string;
  heading: string;
  switchPrompt: string;
  switchLinkLabel: string;
  switchHref: string;
  children: ReactNode;
};

export const AuthCard = ({
  id,
  heading,
  switchPrompt,
  switchLinkLabel,
  switchHref,
  children,
}: AuthCardProps): ReactElement => {
  return (
    <section
      aria-labelledby={id}
      className="border-border bg-surface shadow-card relative flex w-full max-w-115 flex-col gap-5 justify-self-center rounded-lg border px-5 py-6 md:gap-6 md:p-8"
    >
      {/* The mobile design's 26px heading sits between two Tailwind steps. */}
      <h2
        id={id}
        className="leading-heading md:text-section-sm text-[1.625rem] font-bold"
      >
        {heading}
      </h2>
      {children}
      <p className="border-border text-text-muted border-t pt-4 text-center">
        {switchPrompt}{" "}
        <Link
          href={switchHref}
          className="font-semibold underline underline-offset-3"
        >
          {switchLinkLabel}
        </Link>
      </p>
    </section>
  );
};

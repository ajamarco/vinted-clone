import type { ReactElement, ReactNode } from "react";

type AuthFrameProps = {
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
};

export const AuthFrame = ({
  eyebrow,
  title,
  lede,
  children,
}: AuthFrameProps): ReactElement => {
  return (
    <main className="flex-1 px-4 py-6 md:px-0 md:py-16">
      <div className="mx-auto w-full max-w-300 md:px-8">
        {/* The 900px breakpoint matches the hero. The hairline is an inner frame. */}
        <div className="border-border before:border-border relative grid items-center gap-7 rounded-lg border-2 border-dashed px-5 py-7 before:pointer-events-none before:absolute before:inset-1.5 before:rounded-md before:border before:opacity-60 min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] min-[900px]:px-12 min-[900px]:py-16 md:gap-12 md:px-6 md:py-8">
          <div className="relative flex flex-col gap-3 md:gap-6">
            {/* The design's 0.06em and -0.02em letter spacings, the 14ch and 34ch widths and the fluid title size have no tokens. */}
            <p className="text-text-muted text-xs font-semibold tracking-[0.06em] uppercase">
              {eyebrow}
            </p>
            <h1 className="leading-heading text-4xl font-bold tracking-[-0.02em] md:max-w-[14ch] md:text-[length:clamp(2.25rem,3vw_+_1rem,3.5rem)]">
              {title}
            </h1>
            <p className="text-text-muted text-[17px] md:max-w-[34ch] md:text-xl">
              {lede}
            </p>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
};

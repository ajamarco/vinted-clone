"use client";

import { useState } from "react";
import type { ReactElement, UIEvent } from "react";
import Image from "next/image";

import { MAIN_PHOTO_SIZES } from "@/lib/listings/listing-images";
import { cn } from "@/lib/utils";

export type Slide = {
  url: string;
  alt: string;
};

type ItemPhotoSlidesProps = {
  slides: Slide[];
};

export const ItemPhotoSlides = ({
  slides,
}: ItemPhotoSlidesProps): ReactElement => {
  const [activeIndex, setActiveIndex] = useState(0);

  // The photo in view is the one nearest to where the row has scrolled.
  const handleScroll = (event: UIEvent<HTMLUListElement>): void => {
    const row = event.currentTarget;
    const items = Array.from(row.children) as HTMLElement[];
    const start = items[0]?.offsetLeft ?? 0;
    const distances = items.map((item) =>
      Math.abs(item.offsetLeft - start - row.scrollLeft),
    );

    setActiveIndex(distances.indexOf(Math.min(...distances)));
  };

  return (
    // The negative margin lets the row reach both edges of the screen.
    <div className="-mx-6 md:hidden">
      {/* Focusable, so the row can be scrolled with the arrow keys. */}
      <ul
        aria-label="Item photos"
        tabIndex={0}
        onScroll={handleScroll}
        className="scrollbar-hidden flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 focus-visible:-outline-offset-2"
      >
        {slides.map((slide, index) => (
          // The design's 86% slide width has no standard Tailwind step.
          <li
            key={index}
            className="border-border bg-surface relative aspect-4/5 shrink-0 basis-[86%] snap-start overflow-hidden rounded-lg border"
          >
            {/* The first matches the desktop's large photo, so the browser
                downloads it once. */}
            <Image
              src={slide.url}
              alt={slide.alt}
              fill
              sizes={MAIN_PHOTO_SIZES}
              loading={index === 0 ? "eager" : "lazy"}
              className="object-cover"
            />
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex justify-center gap-2 pt-3">
        {slides.map((slide, index) => (
          <span
            key={index}
            data-active={index === activeIndex}
            className={cn(
              "size-2 rounded-full",
              index === activeIndex ? "bg-primary" : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
};

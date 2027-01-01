"use client";

import { useState } from "react";
import type { ReactElement } from "react";
import Image from "next/image";

import { ItemPhotoSlides } from "@/components/listings/item/ItemPhotoSlides";
import { SaveButton } from "@/components/listings/item/SaveButton";
import { Badge } from "@/components/ui/badge";
import { BADGE_LABELS } from "@/lib/listings/listing-badge";
import { MAIN_PHOTO_SIZES } from "@/lib/listings/listing-images";
import { cn } from "@/lib/utils";
import type { ListingBadge, ListingPhoto } from "@/types/listing";

type ItemGalleryProps = {
  title: string;
  photos: ListingPhoto[];
  badge: ListingBadge | null;
};

export const ItemGallery = ({
  title,
  photos,
  badge,
}: ItemGalleryProps): ReactElement => {
  // Photo indexes by place: the first is in the large frame, the rest are the
  // thumbnails.
  const [order, setOrder] = useState(() => photos.map((_, index) => index));
  const [mainIndex = 0, ...thumbnailIndexes] = order;
  const mainPhoto = photos[mainIndex];
  // With more than one photo, phones swipe through them instead.
  const hasSlides = photos.length > 1;

  const getAlt = (photo: ListingPhoto, index: number): string =>
    photo.alt ||
    (photos.length > 1
      ? `${title}, photo ${index + 1} of ${photos.length}`
      : title);

  const swapWithMain = (place: number): void => {
    setOrder((current) =>
      current.map((index, position) => {
        if (position === 0) {
          return current[place] ?? index;
        }

        return position === place ? (current[0] ?? index) : index;
      }),
    );
  };

  return (
    <div className="relative flex min-w-0 grow basis-115 flex-col gap-3">
      {/* Over the photos on phones; on desktop it is with the other buttons. */}
      <SaveButton className="border-border bg-surface shadow-card absolute top-3 right-3 z-1 h-11 rounded-full border md:hidden" />
      {hasSlides && (
        <ItemPhotoSlides
          slides={photos.map((photo, index) => ({
            url: photo.url,
            alt: getAlt(photo, index),
          }))}
        />
      )}
      <div
        className={cn(
          "border-border bg-surface shadow-card relative aspect-4/5 overflow-hidden rounded-lg border",
          hasSlides && "max-md:hidden",
        )}
      >
        {mainPhoto === undefined ? (
          <p className="text-text-muted flex h-full items-center justify-center">
            No photo
          </p>
        ) : (
          <Image
            src={mainPhoto.url}
            alt={getAlt(mainPhoto, mainIndex)}
            fill
            sizes={MAIN_PHOTO_SIZES}
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        )}
        {badge !== null && (
          // Phones show the badge beside the brand instead.
          <Badge
            variant={badge}
            className="absolute top-3 left-3 max-md:hidden"
          >
            {BADGE_LABELS[badge]}
          </Badge>
        )}
      </div>

      {thumbnailIndexes.length > 0 && (
        <div
          role="group"
          aria-label="Choose a photo"
          className="grid grid-cols-4 gap-3 max-md:hidden"
        >
          {thumbnailIndexes.map((index, thumbnail) => {
            const photo = photos[index];

            return photo === undefined ? null : (
              // Keyed by place, not photo, so that focus stays put after a swap.
              <button
                key={thumbnail}
                type="button"
                aria-label={`Show photo ${index + 1} of ${photos.length}`}
                onClick={() => swapWithMain(thumbnail + 1)}
                className="border-border bg-surface relative aspect-4/5 cursor-pointer overflow-hidden rounded-md border"
              >
                <Image
                  src={photo.url}
                  alt=""
                  fill
                  sizes="(max-width: 960px) 25vw, 150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

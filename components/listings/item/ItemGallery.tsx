import type { ReactElement } from "react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { BADGE_LABELS } from "@/lib/listings/listing-badge";
import type { ListingBadge, ListingPhoto } from "@/types/listing";

type ItemGalleryProps = {
  title: string;
  photo: ListingPhoto | null;
  badge: ListingBadge | null;
};

export const ItemGallery = ({
  title,
  photo,
  badge,
}: ItemGalleryProps): ReactElement => {
  return (
    <div className="border-border bg-surface shadow-card relative aspect-4/5 min-w-0 grow basis-115 overflow-hidden rounded-lg border">
      {photo === null ? (
        <p className="text-text-muted flex h-full items-center justify-center">
          No photo
        </p>
      ) : (
        <Image
          src={photo.url}
          alt={photo.alt || title}
          fill
          sizes="(max-width: 960px) 100vw, 600px"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      )}
      {badge !== null && (
        <Badge variant={badge} className="absolute top-3 left-3">
          {BADGE_LABELS[badge]}
        </Badge>
      )}
    </div>
  );
};

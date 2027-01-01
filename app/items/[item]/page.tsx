import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import type { ReactElement } from "react";

import { ItemGallery } from "@/components/listings/item/ItemGallery";
import { ItemSummary } from "@/components/listings/item/ItemSummary";
import { getListing } from "@/lib/listings/get-listing";
import { getItemPath, getPublicIdFromSegment } from "@/lib/listings/item-path";

type ItemPageProps = {
  params: Promise<{ item: string }>;
};

export const generateMetadata = async ({
  params,
}: ItemPageProps): Promise<Metadata> => {
  const publicId = getPublicIdFromSegment((await params).item);
  const listing = publicId === null ? null : await getListing(publicId);

  return listing === null ? {} : { title: `${listing.title} — Wontid` };
};

const ItemPage = async ({ params }: ItemPageProps): Promise<ReactElement> => {
  const { item } = await params;
  const publicId = getPublicIdFromSegment(item);

  if (publicId === null) {
    notFound();
  }

  const listing = await getListing(publicId);

  if (listing === null) {
    notFound();
  }

  const path = getItemPath(listing.publicId, listing.title);

  if (path !== `/items/${item}`) {
    permanentRedirect(path);
  }

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-300 flex-wrap items-start gap-x-12 gap-y-8 px-6 py-8 md:px-8">
        {/* The key starts the next listing on its own main photo. */}
        <ItemGallery
          key={listing.publicId}
          title={listing.title}
          photos={listing.photos}
          badge={listing.badge}
        />
        <ItemSummary
          title={listing.title}
          brand={listing.brand}
          priceCents={listing.priceCents}
          size={listing.size}
          condition={listing.condition}
          tags={listing.tags}
        />
      </div>
    </main>
  );
};

export default ItemPage;

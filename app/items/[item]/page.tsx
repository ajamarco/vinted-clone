import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import type { ReactElement } from "react";

import { ItemDetails } from "@/components/listings/ItemDetails";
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
      <ItemDetails title={listing.title} />
    </main>
  );
};

export default ItemPage;

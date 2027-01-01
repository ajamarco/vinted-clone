import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import type { ReactElement } from "react";

import { ItemActions } from "@/components/listings/item/ItemActions";
import { ItemBackLink } from "@/components/listings/item/ItemBackLink";
import { ItemBreadcrumbs } from "@/components/listings/item/ItemBreadcrumbs";
import { ItemBuyBar } from "@/components/listings/item/ItemBuyBar";
import { ItemDescription } from "@/components/listings/item/ItemDescription";
import { ItemGallery } from "@/components/listings/item/ItemGallery";
import { ItemPerks } from "@/components/listings/item/ItemPerks";
import { ItemSpecs } from "@/components/listings/item/ItemSpecs";
import { ItemSummary } from "@/components/listings/item/ItemSummary";
import { SellerListings } from "@/components/listings/item/SellerListings";
import { SellerPanel } from "@/components/listings/item/SellerPanel";
import { getListing } from "@/lib/listings/get-listing";
import { getSellerListings } from "@/lib/listings/get-seller-listings";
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

  const sellerListings = await getSellerListings(
    listing.sellerId,
    listing.publicId,
  );

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-300 px-6 pt-1 md:px-8 md:pt-6 md:pb-4">
        <ItemBackLink />
        <div className="max-md:hidden">
          <ItemBreadcrumbs title={listing.title} />
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-300 flex-wrap items-start gap-x-12 gap-y-6 px-6 pb-8 md:gap-y-8 md:px-8">
        {/* The key starts the next listing on its own main photo. */}
        <ItemGallery
          key={listing.publicId}
          title={listing.title}
          photos={listing.photos}
          badge={listing.badge}
        />
        <div className="flex min-w-0 grow basis-95 flex-col gap-4 md:gap-6">
          <ItemSummary
            title={listing.title}
            brand={listing.brand}
            priceCents={listing.priceCents}
            size={listing.size}
            condition={listing.condition}
            tags={listing.tags}
            badge={listing.badge}
          />
          <ItemActions />
          <SellerPanel name={listing.sellerName} />
          <ItemPerks />
        </div>
      </div>
      <div className="mx-auto w-full max-w-300 px-6 md:px-8">
        <section
          aria-label="Item information"
          className="border-border flex flex-wrap gap-x-12 gap-y-8 pb-8 md:border-t md:py-12"
        >
          <ItemDescription description={listing.description} />
          <ItemSpecs
            category={listing.category}
            brand={listing.brand}
            size={listing.size}
            condition={listing.condition}
            material={listing.material}
          />
        </section>
        <SellerListings
          sellerName={listing.sellerName}
          listings={sellerListings}
        />
      </div>
      <ItemBuyBar priceCents={listing.priceCents} />
    </main>
  );
};

export default ItemPage;

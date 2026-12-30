import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactElement } from "react";

import { AddListing } from "@/components/listings/AddListing";
import { isSignedIn } from "@/lib/auth/is-signed-in";

export const metadata: Metadata = {
  title: "Add a listing — Wontid",
};

const SellPage = async (): Promise<ReactElement> => {
  if (!(await isSignedIn())) {
    redirect("/sign-in?next=/sell");
  }

  return (
    <main className="flex flex-1 flex-col">
      <AddListing />
    </main>
  );
};

export default SellPage;

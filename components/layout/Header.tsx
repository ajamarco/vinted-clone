import type { ReactElement } from "react";

import { CategoryBar } from "@/components/layout/CategoryBar";
import { Navbar } from "@/components/layout/Navbar";
import { getCategories } from "@/lib/categories/get-categories";

export const Header = async (): Promise<ReactElement> => {
  const categories = await getCategories();

  return (
    <header className="border-border bg-surface sticky top-0 z-50 border-b">
      <Navbar />
      <CategoryBar categories={categories} />
    </header>
  );
};

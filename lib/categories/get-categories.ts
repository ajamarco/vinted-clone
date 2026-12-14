import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/types/category";

// Any failure gives an empty list, so the header can never break a page.
export const getCategories = async (): Promise<Category[]> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug")
      .order("position");

    return error ? [] : (data ?? []);
  } catch {
    return [];
  }
};

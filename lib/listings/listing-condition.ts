import type { Condition } from "@/types/listing";

// How each condition reads on its own, as a chip on the item page.
export const CONDITION_LABELS: Record<Condition, string> = {
  "New with tags": "New with tags",
  "Like new": "Like new condition",
  "Very good": "Very good condition",
  Good: "Good condition",
};

export const isCondition = (value: string): value is Condition =>
  Object.hasOwn(CONDITION_LABELS, value);

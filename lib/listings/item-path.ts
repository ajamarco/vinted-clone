// The one place that knows the format of an item address:
// /items/{12-character code}-{slug of the title}.

const ITEM_SEGMENT_PATTERN = /^([0-9a-f]{12})(?:-|$)/;

const getSlug = (title: string): string =>
  title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getItemPath = (publicId: string, title: string): string => {
  const slug = getSlug(title);

  return slug === "" ? `/items/${publicId}` : `/items/${publicId}-${slug}`;
};

export const getPublicIdFromSegment = (segment: string): string | null =>
  ITEM_SEGMENT_PATTERN.exec(segment)?.[1] ?? null;

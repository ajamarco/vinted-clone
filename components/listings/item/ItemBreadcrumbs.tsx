import type { ReactElement } from "react";
import Link from "next/link";

type ItemBreadcrumbsProps = {
  title: string;
};

// Placeholders with "#" links until the category structure is decided.
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Category", href: "#" },
  { label: "Subcategory", href: "#" },
];

export const ItemBreadcrumbs = ({
  title,
}: ItemBreadcrumbsProps): ReactElement => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="text-text-muted flex flex-wrap gap-2 text-sm">
        {LINKS.map(({ label, href }) => (
          <li key={label} className="flex gap-2">
            <Link
              href={href}
              className="text-text-muted underline underline-offset-3"
            >
              {label}
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
          </li>
        ))}
        <li
          aria-current="page"
          className="text-text min-w-0 font-semibold break-words"
        >
          {title}
        </li>
      </ol>
    </nav>
  );
};

import type { ReactElement } from "react";

import { ReturnsIcon } from "@/components/ui/icons/ReturnsIcon";
import { ShieldCheckIcon } from "@/components/ui/icons/ShieldCheckIcon";
import { TruckIcon } from "@/components/ui/icons/TruckIcon";

// Example wording, for the team to agree.
const PERKS = [
  { text: "Tracked postage, priced at checkout", Icon: TruckIcon },
  { text: "Buyer protection on every order", Icon: ShieldCheckIcon },
  {
    text: "Returns accepted within 14 days if not as described",
    Icon: ReturnsIcon,
  },
];

export const ItemPerks = (): ReactElement => {
  return (
    <ul
      aria-label="Postage, protection and returns"
      className="border-border bg-surface divide-border divide-y rounded-lg border px-4 py-1 md:px-6"
    >
      {PERKS.map(({ text, Icon }) => (
        <li key={text} className="flex items-center gap-3 py-3">
          <span className="text-primary shrink-0">
            <Icon />
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
};

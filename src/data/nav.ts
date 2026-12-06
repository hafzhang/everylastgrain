// Only published routes appear in navigation. Future pages are added after
// their content passes the product plan's verification and release gates.
import { FINDS } from "./original";

export interface NavLink {
  label: string;
  href: string;
  edition?: "3d" | "25d" | "both";
}

export interface NavGroup {
  group: string;
  links: NavLink[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    group: "Start here",
    links: [
      { label: "Home", href: "/" },
      { label: "Where to Play", href: "/where-to-play/" },
      { label: `All ${FINDS.length} Finds`, href: "/finds/", edition: "3d" },
    ],
  },
  {
    group: "Safe access",
    links: [
      { label: "Mobile App Safety", href: "/mobile/", edition: "both" },
      { label: "What “Unblocked” Means", href: "/unblocked/", edition: "both" },
    ],
  },
];

export const ALL_NAV_LINKS: NavLink[] = NAV_GROUPS.flatMap((g) => g.links);

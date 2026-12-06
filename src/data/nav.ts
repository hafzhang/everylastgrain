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
      { label: "How to Play", href: "/how-to-play/", edition: "3d" },
      { label: `All ${FINDS.length} Finds`, href: "/finds/", edition: "3d" },
    ],
  },
  {
    group: "Platforms & safe access",
    links: [
      { label: "Steam Status", href: "/steam/", edition: "3d" },
      { label: "Mobile App Safety", href: "/mobile/", edition: "both" },
      { label: "What “Unblocked” Means", href: "/unblocked/", edition: "both" },
    ],
  },
  {
    group: "Site",
    links: [{ label: "About & Corrections", href: "/about/" }],
  },
];

export const ALL_NAV_LINKS: NavLink[] = NAV_GROUPS.flatMap((g) => g.links);

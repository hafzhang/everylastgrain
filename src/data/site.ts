// Central fact ledger. Every external URL and version string used on the site
// lives here so pages never invent links. Only first-party sources are listed:
// - Oliver Kuso's official itch.io page and devlogs (3D original)
// - Mana's official game page (co-op full game)
// - The 2.5D edition's own distribution site (fan remake)

export const SITE = {
  name: "Every Last Grain Guide",
  domain: "https://everylastgrain.guide",
  checkedDate: "December 5, 2026",
  latestUpdate: "Update 24",
  latestUpdateDate: "December 4, 2026",
  shareImage: "/images/every-last-grain-guide-og.png",
  editorialTeam: "Every Last Grain Guide editorial team",
  correctionsEmail: "corrections@everylastgrain.guide",
} as const;

export const OFFICIAL = {
  itch: "https://oliver-kuso.itch.io/every-last-grain",
  devlogIndex: "https://oliver-kuso.itch.io/every-last-grain/devlog",
  update12:
    "https://oliver-kuso.itch.io/every-last-grain/devlog/1800400/update-12-the-real-one-lives-here",
  discord: "https://discord.gg/8zB3ajGHf",
  mana: "https://mana.gs/game/every-last-grain",
  manaPlay: "https://mana.gs/play/every-last-grain",
  // 2.5D Oasis Edition — fan remake, distributed on its own site by its maker.
  // NOTE: the product plan assumed an itch.io page; the maker's own
  // announcement (dev.to, Nov 25) points here instead. Re-verify in January.
  oasis: "https://everylastgraingame.com/",
} as const;

export const VIDEO_GAME = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "Every Last Grain",
  url: OFFICIAL.itch,
  description:
    "A free first-person incremental digging game by Oliver Kuso, playable in a desktop browser on itch.io.",
  author: {
    "@type": "Person",
    name: "Oliver Kuso",
  },
  gamePlatform: ["Web browser", "PC"],
  applicationCategory: "Game",
  genre: "Incremental game",
  isAccessibleForFree: true,
  inLanguage: "en",
  image: `${SITE.domain}${SITE.shareImage}`,
  sameAs: [OFFICIAL.itch],
} as const;

export type Edition = "3d" | "25d" | "both";

export const EDITION_LABEL: Record<Edition, string> = {
  "3d": "3D Original",
  "25d": "2.5D Oasis Edition",
  both: "Both versions",
};

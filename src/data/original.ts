export interface FindEntry {
  name: string;
  price: string;
  rarity: "pending" | "common" | "uncommon" | "rare" | "epic" | "legendary";
  location: string;
  note: string;
  confirmed: boolean;
}

// The official itch.io page promises 14 finds. Only Swim Trunks is named in
// first-party material (Update 2), so every other cell remains pending.
export const FINDS: FindEntry[] = [
  {
    name: "Swim Trunks",
    price: "Pending verification",
    rarity: "pending",
    location: "Pending verification",
    note: "Named in the official Update 2 devlog, which fixed finds peeking out of sand pile sides.",
    confirmed: true,
  },
  ...Array.from({ length: 13 }, (_, i) => ({
    name: `Find slot ${i + 2} — name pending`,
    price: "Pending verification",
    rarity: "pending" as const,
    location: "Pending verification",
    note: "Awaiting row-by-row confirmation in the official itch.io build.",
    confirmed: false,
  })),
];

// The official itch.io page states 48 skills. Treasure Sense is the only skill
// currently described in the public first-party material used by this site.
export const ORIGINAL_SKILLS = [
  { name: "Treasure Sense", confirmed: true },
  ...Array.from({ length: 47 }, (_, i) => ({
    name: `Skill slot ${i + 2} — name pending`,
    confirmed: false,
  })),
];

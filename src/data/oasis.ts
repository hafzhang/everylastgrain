// All data here is transcribed from the 2.5D Oasis Edition's own first-party
// pages (everylastgraingame.com homepage and /relics-and-endings), fetched
// and checked on 2026-12-06. Nothing is copied from competitor guide sites.

export interface OasisTool {
  tier: number;
  name: string;
  cost: string;
  region: string;
  role: string;
}

// Verbatim from the maker's structured "7 Tools & 4 Desert Regions" table.
export const OASIS_TOOLS: OasisTool[] = [
  {
    tier: 1,
    name: "Teaspoon",
    cost: "Free",
    region: "Golden Basin",
    role: "Starter tool — scoop the first sand and rescue Helper Drone #1.",
  },
  {
    tier: 2,
    name: "Garden Trowel",
    cost: "$220",
    region: "Golden Basin",
    role: "Fast early trenches and early relic hunting.",
  },
  {
    tier: 3,
    name: "Steel Shovel",
    cost: "$850",
    region: "Coastal Dunes",
    role: "Slices toward the Buried Oasis and Sunken Galleon.",
  },
  {
    tier: 4,
    name: "Motor Sand Plow",
    cost: "$3,400",
    region: "Coastal Dunes",
    role: "Motorized front auger that widens paths rapidly.",
  },
  {
    tier: 5,
    name: "Twin-Turbine Vacuum",
    cost: "$15,000",
    region: "Outer Red Canyon",
    role: "High-suction vortex that pulls thick ridges.",
  },
  {
    tier: 6,
    name: "Dune Eater Excavator",
    cost: "$62,000",
    region: "Deep Red-Sand Canyon",
    role: "Heavy tracked harvester that crushes hard dunes.",
  },
  {
    tier: 7,
    name: "Glass Singularity Beam",
    cost: "$210,000",
    region: "Central Sun Citadel",
    role: "Orbital beam that vaporizes the highest peaks.",
  },
];

// The maker's own relics-and-endings page quotes different prices for the
// final two tools in narrative text ($75,000 / $280,000). We surface the
// conflict instead of choosing one.
export const OASIS_PRICE_CONFLICT = [
  {
    tool: "Dune Eater Excavator",
    structuredTable: "$62,000",
    narrativeText: "$75,000",
  },
  {
    tool: "Glass Singularity Beam",
    structuredTable: "$210,000",
    narrativeText: "$280,000",
  },
];

export interface OasisRelic {
  name: string;
  kind: "artifact" | "rune";
  region: string;
  cash: string;
  buff: string;
}

export const OASIS_RELICS: OasisRelic[] = [
  {
    name: "Lost Contractor's Watch",
    kind: "artifact",
    region: "North of Camp",
    cash: "+$45",
    buff: "Dig cooldown -12%.",
  },
  {
    name: "Lodestone Compass",
    kind: "artifact",
    region: "East of Drone #1",
    cash: "+$85",
    buff: "Loot and glint magnet radius +60%.",
  },
  {
    name: "Message in a Bottle",
    kind: "artifact",
    region: "South of Oasis",
    cash: "+$180",
    buff: "Movement speed +12%.",
  },
  {
    name: "Solarized Amber Shard",
    kind: "artifact",
    region: "North-Center Ridge",
    cash: "+$380",
    buff: "Furnace glass value +25%.",
  },
  {
    name: "Captain's Brass Astrolabe",
    kind: "artifact",
    region: "West of Shipwreck",
    cash: "+$700",
    buff: "Faster Sonar recharge and a longer scan.",
  },
  {
    name: "Leviathan Rib Fossil",
    kind: "artifact",
    region: "Deep Red Canyon",
    cash: "+$1,400",
    buff: "All tools dig torque +20%.",
  },
  {
    name: "Sunken Sun Diadem",
    kind: "artifact",
    region: "Far East Canyon",
    cash: "+$2,600",
    buff: "Helper Drones excavate +35% faster.",
  },
  {
    name: "Refracted Prism Core",
    kind: "artifact",
    region: "South of Citadel",
    cash: "+$3,600",
    buff: "All glass sales +30%.",
  },
  {
    name: "Sun Rune I: Dawn",
    kind: "rune",
    region: "Far Northwest Corner",
    cash: "+$550",
    buff: "Rune Socket 1/4 and +10% dig radius.",
  },
  {
    name: "Sun Rune II: Tide",
    kind: "rune",
    region: "Far Northeast Corner",
    cash: "+$1,400",
    buff: "Rune Socket 2/4 and +10% dig radius.",
  },
  {
    name: "Sun Rune III: Hearth",
    kind: "rune",
    region: "Far Southwest Corner",
    cash: "+$180",
    buff: "Rune Socket 3/4 and +15% glass value.",
  },
  {
    name: "Sun Rune IV: Zenith",
    kind: "rune",
    region: "Far Southeast Corner",
    cash: "+$3,500",
    buff: "Rune Socket 4/4 and +25% dig torque.",
  },
];

export interface OasisLandmark {
  name: string;
  location: string;
  bonus: string;
  effect: string;
}

export const OASIS_LANDMARKS: OasisLandmark[] = [
  {
    name: "Helper Drone #1",
    location: "Just east of Camp",
    bonus: "+$55",
    effect:
      "Spawns a permanent auto-digger and unlocks the Drone Factory (up to 4 bots).",
  },
  {
    name: "Buried Oasis Spring",
    location: "Northwest Dunes",
    bonus: "+$450",
    effect:
      "Revives palms, spring water and ancient aqueducts, adds an Outpost Relay Furnace, grants +25% move/dig speed and -50% nearby storm blow-back.",
  },
  {
    name: "Sunken Galleon Wreck",
    location: "Northeast Dunes",
    bonus: "+$2,200",
    effect:
      "Opens a treasure chest and unlocks the Golden Sieve (+100% glass sale value).",
  },
  {
    name: "Buried Sun Citadel",
    location: "Center Peak",
    bonus: "+$8,000",
    effect:
      "Awakens the Sun Crystal, connects full-map aqueduct flow and reveals 4 Sun Rune sockets.",
  },
];

export const OASIS_EVENTS = [
  {
    name: "Sandstorm Blow-Back",
    detail:
      "A 4-second wind warning precedes gusts that blow shallow drifts back across cleared sand (never re-burying unlocked landmarks or relics). Drifted areas glow as 2.5x golden-vein sand for 12 seconds after the storm; an Oasis or the $15,000 Windbreak counters it.",
  },
  {
    name: "Starfall Meteor",
    detail:
      "Slams into a dense dune, carving a wide free crater and leaving a glowing turquoise Star-Glass Core that pays a scaled cash burst on pickup.",
  },
  {
    name: "Wandering Camel Caravan",
    detail:
      "Parks next to Camp for 45 seconds. Its banner sells a 60-second 2x Furnace Overdrive, an instant map-wide Sonar pulse, or a mystery glass crate.",
  },
  {
    name: "Pressure Blast Barrels & Mirage Chests",
    detail:
      "Half-buried red barrels trigger shockwave excavations across tough ridges; timed Mirage Chests reward fast sprinting before they vanish.",
  },
  {
    name: "Scarabs, Geysers & Dust Devils",
    detail:
      "Golden Scarabs grant +45% Sun Fever plus cash, Golden Sand Geysers give 2x dig power and 3x glass value, and Playful Dust Devils offer a free sand blast with a 6-second speed boost.",
  },
];

export const OASIS_CONTROLS = [
  { input: "Hold pointer / touch", action: "Move the explorer and scoop sand continuously." },
  { input: "Space / C", action: "Toggle hands-free Auto-Suction." },
  { input: "WASD / Arrow keys", action: "Steer on desktop." },
  { input: "Shift", action: "Slow precision walking." },
  { input: "E", action: "Trigger Sun Fever once charged." },
  { input: "Q", action: "Active tool skills (added in v2.0)." },
  { input: "B", action: "Open the Shop." },
  { input: "F", action: "Activate the Deep Sonar Scanner ($1,200 Camp Tech)." },
  { input: "M", action: "Toggle Overview to inspect cleared terrain and aqueducts." },
];

export const OASIS_ENDINGS = [
  {
    name: "Standard Ending — The Glass Resort",
    trigger:
      "Reach 98.0% clearance and press Final Sweep without collecting all four Sun Rune Tablets or buying the Pure Glass Lens Core.",
    outcome:
      "The tycoon wires the $1,000,000 contract payout and fences off the unearthed Sun Citadel as a glass luxury resort, then teases the next contract: melting an entire glacier.",
  },
  {
    name: "Secret True Ending — Oasis Kingdom Restored",
    trigger:
      "Awaken the Buried Sun Citadel, collect all four Sun Rune Tablets (Dawn, Tide, Hearth, Zenith), buy the Pure Glass Lens Core ($180,000) under Shop → Camp Tech, then press Final Sweep at 98.0%.",
    outcome:
      "Turquoise light erupts from the Sun Crystal, restoring oasis palms and flowing turquoise waterways across the basin while repelling the tycoon's bulldozers permanently.",
  },
];

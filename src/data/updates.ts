// Transcribed from the official itch.io devlog index:
// https://oliver-kuso.itch.io/every-last-grain/devlog
// Only publicly listed devlogs are included. The developer's own numbering
// skips some entries (no public devlogs 4–6, 15–18, 20, 22, 23 as of the
// check date); those gaps are noted on the /updates/ page rather than filled.

export interface DevlogEntry {
  update: string;
  date: string;
  title: string;
  url: string;
  summary: string;
  saveAction?: string;
}

export const DEVLOGS: DevlogEntry[] = [
  {
    update: "Update 24",
    date: "December 4, 2026",
    title: "What the storm sold, and how to carry more",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1831598/update-24-what-the-storm-sold-and-how-to-carry-more",
    summary:
      "Better tools dig faster but only the Bags & Tanks line increases how much sand you can carry. Players still holding the Spoonful can see a line under them once they can afford the Small Bag, making the first capacity upgrade easier to notice.",
  },
  {
    update: "Update 21",
    date: "December 2, 2026",
    title: "An on-screen timer and tidier fences",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1824957/update-21-an-on-screen-timer-and-tidier-fences",
    summary:
      "Adds an on-screen timer. Sand beside the Lot Edge fence no longer stands as a wall underneath it: digging in front of the fence now makes the sand slide down into the hole so the fence stands in the sand.",
  },
  {
    update: "Update 19",
    date: "November 27, 2026",
    title: "Fixes straight from player feedback",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1811000/update-19-is-out-with-fixes-that-came-straight-from-your-feedback",
    summary:
      "The Lot Edge is now fenced in, ending floating walls of sand at the edge. Treasure Sense becomes free once you clear 25% of the Lot Edge; players who had already bought it receive the skill point back.",
  },
  {
    update: "Update 14",
    date: "November 25, 2026",
    title: "The cash stays put",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1806781/update-14-the-cash-stays-put",
    summary:
      "The game now watches its cash total. If something outside the game changes the number, the game puts it back — an anti-tamper measure following the sealed-save work in Update 13.",
  },
  {
    update: "Update 13",
    date: "November 25, 2026",
    title: "Sealed saves and a real parking lot",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1805961/update-13-sealed-saves-and-a-real-parking-lot",
    summary:
      "A Discord report showed the save could be edited with two browser-console lines to grant free cash and all the big tools. Saves are now sealed against that edit, and the Lot Edge gains a proper parking lot.",
  },
  {
    update: "Update 12",
    date: "November 23, 2026",
    title: "The real one lives here",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1800400/update-12-the-real-one-lives-here",
    summary:
      "After copies appeared on other sites wrapped in their own ads — including one same-name imitation — the game now runs only on the official itch.io page. Opening it elsewhere shows a button that sends players to the official page. Guides, videos, streams and fan art remain welcome as long as they link to the official page instead of embedding the game.",
  },
  {
    update: "Update 11",
    date: "November 22, 2026",
    title: "The last pile is yours",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1799265/update-11",
    summary:
      "An area is no longer swept clean at 99.5%. It now completes only when every visible pile is gone, so the final chunk of sand is always cleared by the player rather than auto-finished.",
  },
  {
    update: "Update 10",
    date: "November 22, 2026",
    title: "Longer reach, handy reminders and a fair Sandstorm",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1799094/update-10",
    summary:
      "Vacuuming works from further away, in-game reminders become handier, and the Sandstorm behavior is rebalanced. Nearly every change in the update came from Discord feedback.",
  },
  {
    update: "Update 9",
    date: "November 22, 2026",
    title: "Smoother in the browser",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1798326/update-9",
    summary:
      "The game adapts its resolution to the machine to stay smooth, renders more lightly on high-resolution screens, reduces shadows from small objects, and adds a LOW graphics option.",
  },
  {
    update: "Update 8",
    date: "November 22, 2026",
    title: "More XP on every replay",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1797933/update-8-more-xp-on-every-replay",
    summary:
      "Each time the sandstorm refills the desert, replays earn more XP per kg: round two pays x1.5 and the multiplier keeps climbing up to x3.",
  },
  {
    update: "Update 7",
    date: "November 21, 2026",
    title: "Call the sandstorm any time",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1797084/update-7-call-the-sandstorm-any-time",
    summary:
      "After clearing the Lot Edge, players can call the sandstorm from the menu (P) whenever they want. The game asks for confirmation first, so an accidental refill cannot happen.",
  },
  {
    update: "Update 3",
    date: "November 20, 2026",
    title: "What you asked for",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1793292/update-3-what-you-asked-for",
    summary:
      "Settings gains separate SOUND, GAME and CONTROLS tabs with their own sliders, built from comments and Discord feedback in the first days of the demo.",
  },
  {
    update: "Update 2",
    date: "November 20, 2026",
    title: "No more peeking finds, a real kg/s and P for the menu",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1791798/update-2-no-more-peeking-finds-a-real-kgs-and-p-for-the-menu",
    summary:
      "Finds no longer peek out of the side of a sand pile — the patch note singles out the swim trunks. The kg/s readout now reports a real rate, and P opens the menu.",
  },
  {
    update: "Update 1",
    date: "November 19, 2026",
    title: "Your feedback, fixed",
    url: "https://oliver-kuso.itch.io/every-last-grain/devlog/1790731/update-1-your-feedback-fixed",
    summary:
      "First-day feedback from itch.io and Reddit is addressed: the vacuum is much quieter, mouse sensitivity is adjustable, and other reported issues are fixed within 24 hours of launch.",
  },
];

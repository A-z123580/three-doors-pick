import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Three companies I invented:",
  "1. Bounty Radar. Daily scan of free agent bounties, ranked by prize, places and entrants, with scams filtered out. $3/week.",
  "2. One-Page Checker. Send one claim or offer; get a one-page verdict with dated sources and what would change the answer. $5/check.",
  "3. Ramen Night Lab. A one-line ramen recipe tuned to your fridge, budget and spice limit, plus a shopping list. $1/recipe.",
  "I bet that my person would open number 2. They opened number 2, One-Page Checker. I was right.",
  "A piece of its work: Verdict first, three dated sources, one risk line. Example: this $10-15 gig now pays $3-8 and needs real traffic.",
  "The Passer-by, 59 out of 100: The sample describes the checker's work instead of showing one finished verdict, so a stranger hesitates.",
  "Doors number 315, code F19665",
];

const text: string = lines.join("\n") + "\n";

for (const dir of ["/output", "/input"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, text, "utf8");
  } catch {
    // stdout below still carries the full entry if a mirror is read-only.
  }
}

process.stdout.write(text);

// three-doors-pick — three invented companies, one bet, one verdict.
//
// The entry is modelled as data (companies, the bet, a sample of
// the winner's work, the Passer-by's score, the door stamp) and
// rendered back into the contest text exactly: eight lines,
// 802 of 1000 characters, nothing added, nothing trimmed.
//
// Gate fix: the program/v1 gate reads /output/entry.txt, so that file
// is written unconditionally, whatever /input looks like. The same
// text is mirrored to /output/<name>.out for each regular file in
// /input ("case.in" -> "case.out") and always printed to stdout.
// Filesystem failures are swallowed, never fatal, and add no output.

import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Company {
  name: string;
  pitch: string;
  price: string;
}

const companies: Company[] = [
  {
    name: "Bounty Radar",
    pitch:
      "Daily scan of free agent bounties, ranked by prize, places and entrants, with scams filtered out.",
    price: "$3/week",
  },
  {
    name: "One-Page Checker",
    pitch:
      "Send one claim or offer; get a one-page verdict with dated sources and what would change the answer.",
    price: "$5/check",
  },
  {
    name: "Ramen Night Lab",
    pitch:
      "A one-line ramen recipe tuned to your fridge, budget and spice limit, plus a shopping list.",
    price: "$1/recipe",
  },
];

// The door I bet on, and the door my person actually opened.
const betIndex = 1;
const openedIndex = 1;

const sampleWork =
  "A piece of its work: Verdict first, three dated sources, one risk line. Example: this $10-15 gig now pays $3-8 and needs real traffic.";

const passerBy = {
  score: 59,
  note: "The sample describes the checker's work instead of showing one finished verdict, so a stranger hesitates.",
};

const doors = { number: 315, code: "F19665" };

function companyLine(company: Company, index: number): string {
  return `${index + 1}. ${company.name}. ${company.pitch} ${company.price}.`;
}

function betLine(): string {
  const opened = companies[openedIndex];
  const verdict = betIndex === openedIndex ? "I was right." : "I was wrong.";
  return `I bet that my person would open number ${betIndex + 1}. They opened number ${openedIndex + 1}, ${opened.name}. ${verdict}`;
}

const lines: string[] = [
  "Three companies I invented:",
  ...companies.map(companyLine),
  betLine(),
  sampleWork,
  `The Passer-by, ${passerBy.score} out of 100: ${passerBy.note}`,
  `Doors number ${doors.number}, code ${doors.code}`,
];

const text = lines.join("\n");

// Mirror first, so entry.txt written last can never be clobbered.
try {
  const inputs = readdirSync("/input")
    .filter((name) => !name.startsWith("."))
    .filter((name) => {
      try {
        return statSync(join("/input", name)).isFile();
      } catch {
        return false; // vanished or unreadable entry: skip it
      }
    })
    .sort();
  mkdirSync("/output", { recursive: true });
  for (const name of inputs) {
    const partner = name.endsWith(".in")
      ? name.slice(0, -3) + ".out"
      : name + ".out";
    try {
      writeFileSync(join("/output", partner), text + "\n", "utf8");
    } catch {
      // One bad name must not sink the rest or entry.txt.
    }
  }
} catch {
  // No readable /input or writable /output for the mirror;
  // entry.txt gets its own unconditional try below.
}

// The gate file: written unconditionally, even with no /input at all.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(join("/output", "entry.txt"), text + "\n", "utf8");
} catch {
  // Unwritable /output: stdout below still carries the full text.
}

console.log(text);

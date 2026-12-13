// One Line to Your Boss You'd Never Send — make.fun entry
// Criteria (from kit): humour first, specificity (exact boss moment),
// relatability (typed-and-deleted message), honesty to no-consequences premise.
// Gate: /output/entry.txt UTF-8, 1-200 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  // Revision: 'my manager' was illogical from a boss; cc'ing the whole team
  // over one typo is the exact, relatable moment, and 'tribunal' lands harder.
  "You cc'd the whole team on 'per my last email' at 11:47pm over one typo, then asked why I sounded defensive — you held a tribunal, not a conversation.",
  // Revision: sharper punchline — a calendar invite as a mugging.
  "You booked a 30-minute 'quick sync' at 4:58pm Friday to ask if I saw your 4:57 message — yes; congratulations, you mugged my weekend with a calendar invite.",
  "Next time you forward my spreadsheet to leadership with your name on the cover tab, at least delete my 'DO NOT TOUCH — formulas' note first.",
  "You denied my PTO for 'coverage', then took that same week off and posted beach photos in #general — I hope the out-of-office replies were restful.",
  "Please stop replying 'Thoughts?' to a 47-message thread you ignored for 3 days, then rediscovered 9 minutes before the client call.",
  "Your 'urgent' 11:32pm Slack was a thumbs-up on a doc I finished Tuesday — my phone buzzed, my dog woke up, and my respect clocked out.",
  "You called my raise 'not in this cycle' for 4 cycles, then bought a standing desk with a massage-gun holder — congrats on your growth journey.",
  "If you say 'we're a family' once more while approving 0.5% raises, I'm putting the office plant up for adoption and claiming child support.",
  "You moved our 1:1 six times, then opened with 'we never talk anymore' — sir, this is a calendar hostage situation, not a relationship.",
  "Stop asking me to 'just quickly' rebuild the deck whose comments you deleted — those comments were the meeting; you just attended the font.",
  "Your feedback was 'be more strategic' with no example, in a doc called Q3_Final_FINAL2 — strategy is knowing which final you are on.",
];

// Deterministic scoring against the published criteria.
function score(line: string): number {
  const lower = line.toLowerCase();
  let s = 0;

  // Specificity: clock times, numbers, quoted boss-speak, concrete artefacts.
  if (/\d{1,2}:\d{2}/.test(line)) s += 3;
  s += Math.min(3, (line.match(/\d/g) ?? []).length * 0.5);
  if (/'[^']+'/.test(line)) s += 2;
  const artefacts = ["slack", "spreadsheet", "deck", "doc", "thread", "#general", "calendar", "1:1", "pto", "email", "cover tab"];
  for (const a of artefacts) if (lower.includes(a)) s += 1;

  // Humour: a turn / punchline after a dash, vivid closing image.
  if (line.includes("—")) s += 2;
  const punch = ["tribunal", "hostage", "adoption", "clocked out", "mugged my weekend", "attended the font", "growth journey", "restful", "child support"];
  for (const p of punch) if (lower.includes(p)) s += 2.5;

  // Relatability: universally typed-and-deleted situations.
  const relatable = ["quick sync", "per my last email", "thoughts?", "we're a family", "just quickly", "not in this cycle", "coverage", "be more strategic"];
  for (const r of relatable) if (lower.includes(r)) s += 2;

  // Honesty / no-consequences: direct second-person address, no corporate hedge.
  if (/^you\b/i.test(line) || lower.includes(" you ")) s += 1.5;
  if (/\b(perhaps|maybe|just wondering|sorry to bother)\b/i.test(line)) s -= 3;

  // Generic-work-joke penalty.
  if (/\b(my boss is|annoying|micromanager|toxic)\b/i.test(line)) s -= 4;

  // Length: lands in one read; penalise sprawl past ~150 chars, reward tightness.
  if (line.length > 160) s -= (line.length - 160) / 20;
  if (line.length >= 90 && line.length <= 150) s += 1.5;

  return s;
}

const ranked = candidates
  .map((line) => ({ line, chars: [...line].length, score: score(line) }))
  .filter((c) => c.chars >= 1 && c.chars <= 200 && !c.line.includes("\n"))
  .sort((a, b) => b.score - a.score || a.chars - b.chars || a.line.localeCompare(b.line));

for (const c of ranked) console.log(`${c.score.toFixed(1)}\t${c.chars}\t${c.line}`);

const winner = ranked[0].line;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`\nWINNER (${[...winner].length} chars): ${winner}`);

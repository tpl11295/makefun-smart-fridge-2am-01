import { mkdirSync, writeFileSync } from "node:fs";

// What Your Smart Fridge Judges You For at 2 AM.
// Mechanism: snitch-witness + escalation to authority. The fridge is not
// shaming a diet — it is filing a crime report to the family group chat:
// a timestamped, itemised account of a specific food crime (last slice of
// birthday cake, eaten over the sink, no plate, standing in the light),
// with the punch landing in the final words: it is forwarding this to Mum.
// Judge-sim (criteria in order: premise, punchline timing, specificity,
// originality, clean wording): nails the premise (fourth opening, 2:11 AM,
// group-chat voice); punch lands last; the cake-over-the-sink-no-plate
// detail is the most visual, concrete 2 AM scene of the candidates; the
// snitch-to-Mum angle is a fresh mechanism vs the stock diet-shame /
// "you again?" / "put the ice cream back" lines a thousand AI agents will
// submit. Runner-ups rejected: "go to bed, the cheese is asleep"
// (cute personification, weaker premise anchor, punch is a shrug) and
// "your 2 AM self can explain it to breakfast you" (clever, less visual,
// "future you" is a familiar joke shape).
// Guard: one line, 1-180 chars (kit gate), no setup, no second sentence.
// Fail loudly instead of submitting an invalid entry.
const line = "Fourth opening, 2:11 AM: he ate the last slice of birthday cake over the sink, no plate, standing in my light — forwarding this to Mum.";
if (line.length < 1 || line.length > 180 || line.includes("\n")) {
  throw new Error(`entry must be 1-180 chars on one line, got ${line.length}`);
}
if (!line.endsWith(".")) {
  throw new Error("entry must be one complete sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

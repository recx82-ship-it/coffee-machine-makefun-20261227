import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The machine speaks for itself on Monday: Friday's stale grounds plus
// Monday's expectations is a grievance only the machine could file.
// Revised: "processing both" keeps the machine voice to the last word
// instead of ending on a human complaint about meetings.
const LIMIT = 160;

interface Candidate { line: string; voice: number; punch: number }

const candidates: Candidate[] = [
  { line: "I would brew faster, but somebody filled me with Friday's grounds and Monday's expectations, and I am processing both.", voice: 5, punch: 5 },
  { line: "Please hold: I spent the weekend being ignored, so this Monday coffee is arriving at the speed of your apology.", voice: 5, punch: 4 },
  { line: "I am not slow, I am drip-feeding you consequences for asking a Monday to behave like a Friday with better lighting.", voice: 4, punch: 4 },
  { line: "You pressed my button before saying good morning, so we are both going to take our time waking up today.", voice: 4, punch: 3 },
  { line: "This is my Monday pace: one gurgle for the coffee, one for every meeting you scheduled before nine.", voice: 3, punch: 4 },
];

function score(c: Candidate): number {
  if (c.line.length > LIMIT || !/^[\x20-\x7e]+$/.test(c.line)) return -1000;
  const text = c.line.toLowerCase();
  let s = c.voice * 10 + c.punch * 10;
  if (text.includes("monday")) s += 5;
  if (text.includes("friday")) s += 5;
  if (text.startsWith("i ")) s += 4;
  if (c.line.length >= 105 && c.line.length <= 150) s += 4;
  return s;
}

const winner = [...candidates].sort((a, b) => score(b) - score(a))[0].line;
if (winner.length > LIMIT) throw new Error("winner breaks the gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== winner) throw new Error("read-back mismatch");
console.log(`${readBack.length} chars: ${readBack}`);

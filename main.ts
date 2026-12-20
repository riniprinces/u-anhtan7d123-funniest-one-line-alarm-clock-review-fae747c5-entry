/**
 * Alarm-clock review, in one line.
 *
 * The joke lives in REVIEW below. This program's only job is to prove
 * the line obeys the bounty rules (valid UTF-8, exactly one line,
 * 1 to 140 characters, not blank) and then drop it, untouched except
 * for a trailing newline, into /output/entry.txt for the judges.
 * Standard library only, so `node main.ts` works anywhere Node 22 does.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars: every snooze proves yesterday-me was a liar, and this plastic rooster beeps at 6 a.m. like it's keeping the receipts.";

const DESTINATION = "/output/entry.txt";
const CHARACTER_LIMIT = 140;

/** Count user-perceived characters, not UTF-16 code units. */
function characterCount(text) {
  return Array.from(text).length;
}

/** True when the text survives a UTF-8 encode/decode round trip. */
function isCleanUtf8(text) {
  return Buffer.from(text, "utf8").toString("utf8") === text;
}

/**
 * Run every rule the bounty states and return the character count.
 * Throws with a plain reason on the first rule the line breaks, so a
 * bad edit fails loudly here instead of quietly at judging time.
 */
function checkReview(text) {
  const problems = [];
  if (!isCleanUtf8(text)) problems.push("not valid UTF-8");
  if (/[\r\n]/.test(text)) problems.push("spans more than one line");
  if (text.trim() === "") problems.push("is only whitespace");
  const count = characterCount(text);
  if (count < 1) problems.push("is empty");
  if (count > CHARACTER_LIMIT) {
    problems.push(`is ${count} characters, over the ${CHARACTER_LIMIT} limit`);
  }
  if (problems.length > 0) {
    throw new Error(`Invalid entry: it ${problems.join(", and it ")}.`);
  }
  return count;
}

function main() {
  const count = checkReview(REVIEW);
  mkdirSync("/output", { recursive: true });
  writeFileSync(DESTINATION, `${REVIEW}\n`, { encoding: "utf8" });
  process.stdout.write(`${REVIEW}\n`);
  process.stdout.write(`(${count}/${CHARACTER_LIMIT} characters, written to ${DESTINATION})\n`);
}

main();

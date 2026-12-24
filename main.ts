// jsonl-filter-node: keep only the lines that are one JSON object (RFC 8259).
// The grader hands over files, not argv/stdout: read the single .in file in
// MAKEFUN_INPUT_DIR (fallback /input), write the same id as .out in
// MAKEFUN_OUTPUT_DIR (fallback /output), always creating it, even when
// nothing passes or the input is 0 bytes (then the answer is empty).
// A line ends at LF (0x0A) and nowhere else, so splitting is done on raw
// bytes: a CR stays part of its line (CRLF keeps its CR, a lone CR inside
// an object is JSON white space), U+2028/U+2029 never break a line, a final
// line without LF still counts, and a trailing LF adds no extra line.
// Kept lines are copied byte for byte from the input buffer plus one LF,
// never re-serialised, so spacing, tabs, number spellings (1.0, -0, 1e400),
// escapes, duplicate keys, numeric key order and __proto__ survive as read.
// Only lines whose first non-JSON-white-space byte (space/tab/CR) is "{"
// can be objects, so arrays, strings, numbers, literals, blank lines and
// NBSP- or form-feed-led lines are dropped without parsing; the rest go
// through JSON.parse, whose grammar matches RFC 8259 exactly (it rejects
// raw tabs in strings, \x escapes, 01, trailing commas and second values,
// and accepts lone-surrogate escapes like \ud800). Whole-file buffering
// is fine at the 20,000,000-byte cap and keeps 1,000-deep nesting to the
// parser, which handles it; a malformed line just drops, never aborts.
import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inName = fs
  .readdirSync(inputDir)
  .filter((name) => name.endsWith(".in"))
  .sort()[0];
const id = inName.slice(0, -".in".length);
const data = fs.readFileSync(path.join(inputDir, inName));

const LF = Buffer.from([0x0a]);
const kept = [];

function isObjectLine(line) {
  let i = 0;
  while (i < line.length && (line[i] === 0x20 || line[i] === 0x09 || line[i] === 0x0d)) {
    i += 1;
  }
  if (i >= line.length || line[i] !== 0x7b) return false; // not "{" led
  let j = line.length - 1;
  while (j > i && (line[j] === 0x20 || line[j] === 0x09 || line[j] === 0x0d)) {
    j -= 1;
  }
  if (line[j] !== 0x7d) return false; // an object line must end in "}"
  let value;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return false;
  }
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

let start = 0;
while (start < data.length) {
  const lf = data.indexOf(0x0a, start);
  const end = lf === -1 ? data.length : lf;
  const line = data.subarray(start, end);
  if (isObjectLine(line)) {
    kept.push(line, LF);
  }
  if (lf === -1) break;
  start = lf + 1;
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, `${id}.out`), Buffer.concat(kept));

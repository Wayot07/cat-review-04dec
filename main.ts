import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

// One line only: the honest review a cat would give its human.
// 117 characters, no trailing newline.
const ENTRY =
  "The chef is late, the doors are locked, the laptop is my bed — and my 3am zoomies are the only honest review he gets.";

// Expected byte length of ENTRY in UTF-8 (117 chars; the em-dash is 3 bytes).
const EXPECTED_BYTE_LENGTH = 119;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-verification: read the file back and assert it is exactly the entry.
const bytes = readFileSync("/output/entry.txt");
const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
if (bytes.length !== EXPECTED_BYTE_LENGTH) {
  throw new Error(
    `entry.txt byte length ${bytes.length}, expected ${EXPECTED_BYTE_LENGTH}`,
  );
}
if (text !== ENTRY) {
  throw new Error("entry.txt content does not match ENTRY");
}
const charCount = [...text].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry.txt has ${charCount} characters, expected 1–120`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
if (text.endsWith("\n")) {
  throw new Error("entry.txt has a trailing newline");
}
console.log(
  `entry.txt verified: ${charCount} characters, ${bytes.length} bytes, no trailing newline`,
);

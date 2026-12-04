import { mkdirSync, writeFileSync } from "node:fs";

// One line only: the honest review a cat would give its human.
// 117 characters, no trailing newline.
const ENTRY =
  "The chef is late, the doors are locked, the laptop is my bed — and my 3am zoomies are the only honest review he gets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

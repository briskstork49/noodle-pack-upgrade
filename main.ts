import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Drop an egg into the rolling broth and swirl it into silky golden ribbons, turning the salty soup into a rich, glossy, ramen-shop bowl in thirty seconds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

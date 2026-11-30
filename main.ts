// Solana in one line: your money arrives before your coffee cools.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Solana moves your money before your coffee cools — thousands of payments a second, for pennies.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

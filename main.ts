// Bondi — Sharing Light, Monday 7 December 2026
// The image is pre-rendered; this program only copies it into place.
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = resolve(entryDir, "entry.png");
const target = resolve(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(source, target);
console.log("Copied pre-rendered entry.png into destination directory", outDir);

#!/usr/bin/env node
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";

const args = process.argv.slice(2);
const command = args[0] ?? "create";
const output = resolve(args[1] ?? "design/pencil/hans-blog-home.pen");
const exportPath = resolve(args[2] ?? "design/pencil/hans-blog-home.png");
const promptPath = resolve(args[3] ?? "design/prompts/hans-blog-editorial-home.md");
const input = args[4] ? resolve(args[4]) : null;

if (!["create", "edit"].includes(command)) {
  console.error("Usage: npm run design:pencil -- <create|edit> [output.pen] [export.png] [prompt.md] [input.pen]");
  process.exit(2);
}

const status = spawnSync("pencil", ["status"], { encoding: "utf8" });
if (status.status !== 0 || status.stdout.includes("Not authenticated")) {
  console.error("Pencil CLI is not authenticated. Run `pencil login` or set `PENCIL_CLI_KEY` first.");
  process.exit(1);
}

mkdirSync(dirname(output), { recursive: true });
mkdirSync(dirname(exportPath), { recursive: true });

const prompt = readFileSync(promptPath, "utf8");
const pencilArgs = [
  "--out",
  output,
  "--prompt",
  prompt,
  "--workspace",
  process.cwd(),
  "--export",
  exportPath,
  "--export-type",
  "png",
  "--enable-preview",
];

if (command === "edit") {
  if (!input) {
    console.error("Edit mode requires an input .pen path as the fifth argument.");
    process.exit(2);
  }
  pencilArgs.unshift("--in", input);
}

const result = spawnSync("pencil", pencilArgs, { stdio: "inherit" });
process.exit(result.status ?? 1);

import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** The 14 steering files, in the order they appear in the POWER.md Steering index. */
export const STEERING_ORDER = [
  "advisory-engagement.md",
  "narrative-general.md",
  "branching-structure.md",
  "flags-and-state.md",
  "dialogue-trees.md",
  "choice-consequence.md",
  "endings-and-convergence.md",
  "pacing-and-puzzles.md",
  "save-and-persistence.md",
  "content-pipeline.md",
  "localization-readiness.md",
  "accessibility-and-comfort.md",
  "verification-policy.md",
  "language-zh-tw.md",
] as const;

export const README_LOCALES = [
  { file: "README.md", label: "English" },
  { file: "README_ZH.md", label: "繁體中文" },
  { file: "README_CN.md", label: "简体中文" },
  { file: "README_JP.md", label: "日本語" },
  { file: "README_KR.md", label: "한국어" },
] as const;

export function read(relativePath: string): string {
  return readFileSync(join(ROOT, relativePath), "utf-8");
}

export function readJson<T = unknown>(relativePath: string): T {
  return JSON.parse(read(relativePath)) as T;
}

export function listSteeringFiles(): string[] {
  return readdirSync(join(ROOT, "steering"))
    .filter((name) => name.endsWith(".md"))
    .sort();
}

/** Recursively collect files under a directory, returned as repo-relative paths. */
export function walk(relativeDir: string, filter?: (name: string) => boolean): string[] {
  const out: string[] = [];
  const recurse = (dir: string) => {
    for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) recurse(rel);
      else if (!filter || filter(entry.name)) out.push(rel);
    }
  };
  recurse(relativeDir);
  return out.sort();
}

/** All markdown documents that may contain cross references. */
export function allDocs(): string[] {
  return ["POWER.md", ...README_LOCALES.map((l) => l.file), ...listSteeringFiles().map((f) => `steering/${f}`)];
}

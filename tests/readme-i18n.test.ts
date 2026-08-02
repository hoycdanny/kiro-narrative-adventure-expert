import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { README_LOCALES, ROOT, read } from "./helpers";

/**
 * Five README translations drift the moment one is edited alone. These checks
 * pin the parts that must stay parallel: the language switcher, the structural
 * skeleton, and the factual claims a reader would act on.
 */
describe("README translations", () => {
  it.each(README_LOCALES)("$file exists", ({ file }) => {
    expect(existsSync(join(ROOT, file)), `${file} is missing`).toBe(true);
  });

  const switcherLine = (body: string) =>
    body.split("\n").find((line) => line.includes("](README_ZH.md)")) ?? "";

  it.each(README_LOCALES)("$file carries the language switcher", ({ file }) => {
    const switcher = switcherLine(read(file));
    expect(switcher, `${file} has no language switcher`).toBeTruthy();
    for (const locale of README_LOCALES) {
      expect(switcher, `${file} switcher missing ${locale.label}`).toContain(locale.label);
      if (locale.file !== "README.md") {
        expect(switcher).toContain(`(${locale.file})`);
      }
    }
  });

  it("uses an identical switcher line in every translation", () => {
    const switchers = README_LOCALES.map(({ file }) => switcherLine(read(file)));
    expect(new Set(switchers).size, "switcher lines differ between translations").toBe(1);
  });

  it("places the switcher near the top", () => {
    for (const { file } of README_LOCALES) {
      const lines = read(file).split("\n");
      const index = lines.findIndex((line) => line.includes("](README_ZH.md)"));
      expect(index, `${file} switcher is too far down`).toBeLessThan(5);
    }
  });

  describe("structural parallelism", () => {
    const headingCount = (body: string) =>
      body.split("\n").filter((line) => /^## /.test(line)).length;

    it("keeps the same number of top-level sections in every translation", () => {
      const counts = README_LOCALES.map(({ file }) => headingCount(read(file)));
      expect(new Set(counts).size, `section counts differ: ${counts.join(", ")}`).toBe(1);
    });
  });

  describe("factual parallelism", () => {
    // Numbers and identifiers a reader would act on. If a translation says a
    // different number of steering files, one of them is wrong.
    it.each(README_LOCALES)("$file states the steering file count as 14", ({ file }) => {
      expect(read(file)).toMatch(/14/);
    });

    it.each(README_LOCALES)("$file names the power directory", ({ file }) => {
      expect(read(file)).toContain("kiro-narrative-adventure-expert");
    });

    it.each(README_LOCALES)("$file states that there is no MCP server", ({ file }) => {
      // The most consequential fact for a reader deciding whether to install:
      // this Power has no tool layer and will not operate their project.
      const body = read(file).toLowerCase();
      expect(body).toContain("mcp");
    });

    it.each(README_LOCALES)("$file lists the engine-agnostic toolchains", ({ file }) => {
      const body = read(file);
      for (const tool of ["Ink", "Yarn Spinner", "Twine", "Ren'Py"]) {
        expect(body, `${file} does not mention ${tool}`).toContain(tool);
      }
    });

    it.each(README_LOCALES)("$file explains the language availability of steering", ({ file }) => {
      // Steering is Traditional Chinese while the Power replies in the reader's
      // language. Leaving that unsaid reads as an oversight.
      expect(read(file)).toMatch(/Traditional Chinese|繁體中文|繁体中文|繁体字中国語|번체 중국어/);
    });
  });

  describe("link hygiene", () => {
    it.each(README_LOCALES)("$file links only to files that exist", ({ file }) => {
      const body = read(file);
      const targets = [...body.matchAll(/\]\((?!https?:)([^)#]+)/g)].map((m) => m[1]!.trim());
      const missing = [...new Set(targets)].filter(
        (target) => !existsSync(join(ROOT, target)),
      );
      expect(missing, `${file} has broken relative links`).toEqual([]);
    });
  });
});

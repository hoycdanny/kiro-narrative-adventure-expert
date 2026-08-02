import { describe, expect, it } from "vitest";
import { listSteeringFiles, read } from "./helpers";

/**
 * Conventions inherited from the sibling Knowledge Base Power. They matter for
 * maintenance rather than correctness: a steering set that drifts into three
 * different shapes becomes much harder to keep accurate.
 */
describe("steering file conventions", () => {
  const files = listSteeringFiles();

  it("has the expected number of steering files", () => {
    expect(files.length).toBe(14);
  });

  describe.each(files)("%s", (name) => {
    const body = read(`steering/${name}`);
    const lines = body.split("\n");

    it("has no YAML frontmatter", () => {
      // The sibling Powers carry no frontmatter on steering files; Kiro loads
      // them by name from the POWER.md index instead.
      expect(lines[0]).not.toBe("---");
    });

    it("opens with a level-one heading", () => {
      expect(lines[0]).toMatch(/^# .+/);
    });

    it("carries a bilingual File Purpose comment after the heading", () => {
      const comment = lines.slice(1, 5).find((l) => l.includes("File Purpose"));
      expect(comment, "missing File Purpose comment").toBeDefined();
      expect(comment).toMatch(/^<!-- File Purpose \/ 本檔案用途: .+ \/ .+ -->$/);
    });

    it("ends with a related-guidance section", () => {
      if (name === "language-zh-tw.md") return; // language conventions have no siblings to link
      expect(body).toMatch(/^## \d+\. 相關指引$/m);
    });

    it("references sibling steering files with backticks, not bare names", () => {
      // Bare filenames in prose are invisible to the cross-reference check.
      const bare = [...body.matchAll(/(?<![`/\w-])([a-z][a-z-]+\.md)(?!`)/g)]
        .map((m) => m[1]!)
        .filter((candidate) => files.includes(candidate));
      expect(bare, `unquoted references: ${bare.join(", ")}`).toEqual([]);
    });

    it("keeps section numbering consecutive", () => {
      const numbers = [...body.matchAll(/^## (\d+)\. /gm)].map((m) => Number(m[1]));
      if (numbers.length === 0) return;
      expect(numbers).toEqual(Array.from({ length: numbers.length }, (_, i) => i));
    });
  });

  it("states the scale-first rule in the entry document", () => {
    expect(read("steering/advisory-engagement.md")).toMatch(/原則一：先問規模/);
  });

  it("keeps the confidence-level system in one place", () => {
    // Three levels, defined once in verification-policy and referenced elsewhere.
    const policy = read("steering/verification-policy.md");
    for (const level of ["HIGH", "MEDIUM", "UNVERIFIED"]) {
      expect(policy).toContain(level);
    }
    // Other files may cite the levels; only one may define them, so that there is
    // a single place to correct when the policy changes.
    const definitions = files.filter((f) =>
      /^### \d+\.\d+ 信心等級$/m.test(read(`steering/${f}`)),
    );
    expect(definitions).toEqual(["verification-policy.md"]);
  });
});

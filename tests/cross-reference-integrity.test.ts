import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ROOT, allDocs, listSteeringFiles, read, walk } from "./helpers";

/**
 * The steering set is heavily cross-referenced by design: a flag question pulls
 * in verification and save migration, and the reader is pointed at the exact
 * section. That only works while the targets exist. A rename anywhere otherwise
 * leaves dangling pointers that nothing reports.
 */
describe("cross-reference integrity", () => {
  const docs = allDocs().filter((path) => existsSync(join(ROOT, path)));
  const steeringFiles = listSteeringFiles();
  const templateFiles = walk("templates", (name) => name.endsWith(".json"));

  describe("template references", () => {
    it.each(docs)("%s references only templates that exist", (doc) => {
      const body = read(doc);
      const referenced = [...body.matchAll(/`(templates\/[A-Za-z0-9._\-/]+\.json)`/g)].map(
        (m) => m[1]!,
      );
      const missing = [...new Set(referenced)].filter((p) => !templateFiles.includes(p));
      expect(missing, `dangling template references in ${doc}`).toEqual([]);
    });

    it("references every template from at least one document", () => {
      // The reverse direction: an unreferenced template is dead weight that will
      // drift out of sync with the prose it was meant to support.
      const allText = docs.map(read).join("\n");
      const unreferenced = templateFiles.filter(
        (p) => !allText.includes(p) && !p.endsWith("_schema.json"),
      );
      expect(unreferenced, "templates referenced by no document").toEqual([]);
    });

    it("references directories rather than files for the profile set", () => {
      // Reference profiles are examples, so the prose points at the directory.
      expect(read("POWER.md")).toContain("project-profiles/");
    });
  });

  describe("steering references", () => {
    it.each(docs)("%s references only steering files that exist", (doc) => {
      const body = read(doc);
      const referenced = [
        ...body.matchAll(/`(?:steering\/)?([a-z][a-z0-9-]*\.md)`/g),
      ].map((m) => m[1]!);
      const missing = [...new Set(referenced)].filter(
        (name) => !steeringFiles.includes(name) && !name.startsWith("README"),
      );
      expect(missing, `dangling steering references in ${doc}`).toEqual([]);
    });

    it("has no orphan steering file", () => {
      // Every steering file should be reachable from another document, otherwise
      // an agent following cross-references will never load it.
      const others = (target: string) =>
        docs.filter((d) => d !== `steering/${target}`).map(read).join("\n");
      for (const file of steeringFiles) {
        expect(others(file), `${file} is referenced nowhere`).toContain(file);
      }
    });
  });

  describe("section references", () => {
    /** Turns "§3.2" or "section 3.2" into a heading matcher for the target file. */
    const hasSection = (body: string, section: string): boolean => {
      const escaped = section.replace(".", "\\.");
      return (
        new RegExp(`^## ${escaped}\\. `, "m").test(body) ||
        new RegExp(`^### ${escaped} `, "m").test(body)
      );
    };

    it.each(docs)("%s points at section numbers that exist", (doc) => {
      const body = read(doc);
      // Matches: `target.md` §3.2   /   `target.md` section 3.2
      const pattern = /`(?:steering\/)?([a-z][a-z0-9-]*\.md)`\s*(?:§|section )(\d+(?:\.\d+)?)/g;
      const dangling: string[] = [];
      for (const match of body.matchAll(pattern)) {
        const [, target, section] = match as unknown as [string, string, string];
        if (!steeringFiles.includes(target)) continue;
        if (!hasSection(read(`steering/${target}`), section)) {
          dangling.push(`${target} §${section}`);
        }
      }
      expect([...new Set(dangling)], `dangling section references in ${doc}`).toEqual([]);
    });
  });

  describe("self-consistency of the capability boundary", () => {
    it("repeats the no-tool-layer limit wherever analysis is offered", () => {
      // The single most likely misunderstanding is that this Power will scan a
      // project. Both the entry document and the verification guide have to say
      // otherwise, because those are the two a user lands on when asking.
      expect(read("POWER.md")).toMatch(/沒有 MCP、沒有工具層/);
      expect(read("steering/verification-policy.md")).toMatch(/本 Power 無工具層/);
    });
  });
});

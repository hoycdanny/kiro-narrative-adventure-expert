import { describe, expect, it } from "vitest";
import { read } from "./helpers";

/**
 * POWER.md is the entry document Kiro reads. If its frontmatter or section
 * skeleton drifts, the Power stops being discoverable or loses the sections the
 * upstream agent relies on. These are the checks that would otherwise only be
 * caught by a human noticing.
 */
describe("POWER.md structure", () => {
  const power = read("POWER.md");

  it("starts with YAML frontmatter", () => {
    expect(power.startsWith("---\n")).toBe(true);
  });

  const frontmatter = power.split("\n---\n")[0] ?? "";

  it.each(["name", "displayName", "description", "keywords"])(
    "declares the %s frontmatter field",
    (field) => {
      expect(frontmatter).toMatch(new RegExp(`^${field}:`, "m"));
    },
  );

  it("uses the installed power directory name so kiroPowers activate resolves", () => {
    expect(frontmatter).toMatch(/^name: kiro-narrative-adventure-expert$/m);
  });

  it("lists keywords as a YAML sequence", () => {
    const keywordBlock = frontmatter.split("keywords:")[1] ?? "";
    const entries = keywordBlock
      .split("\n")
      .filter((line) => line.trim().startsWith("- "));
    expect(entries.length).toBeGreaterThanOrEqual(8);
  });

  it("covers the engine-agnostic tool vocabulary in keywords", () => {
    // The Power is deliberately not tied to one engine or tool, so discovery has
    // to work for users arriving from any of the major toolchains.
    for (const keyword of ["ink", "yarn spinner", "twine", "renpy", "articy"]) {
      expect(frontmatter.toLowerCase()).toContain(keyword);
    }
  });

  it.each([
    "## 能力邊界（Capability Boundaries）",
    "## Onboarding",
    "## Steering",
    "## 技術棧建議（Tech Stack Recommendations）",
    "## 範本（Templates）",
    "## Error Handling",
    "## 參考資料（References）",
  ])("contains the %s section", (heading) => {
    expect(power).toContain(heading);
  });

  it("states the capability boundary before asking any onboarding question", () => {
    // The upstream agent relays the boundary to users. Burying it after the
    // onboarding flow means it gets skipped.
    expect(power.indexOf("## 能力邊界")).toBeLessThan(power.indexOf("## Onboarding"));
  });

  it("declares that the Power has no tool layer", () => {
    expect(power).toMatch(/沒有 MCP、沒有工具層/);
  });

  describe("Onboarding steps", () => {
    const onboarding = power.slice(
      power.indexOf("## Onboarding"),
      power.indexOf("## Steering"),
    );
    const steps = [...onboarding.matchAll(/^### Step (\d+)$/gm)].map((m) => Number(m[1]));

    it("numbers steps consecutively from 1", () => {
      expect(steps).toEqual(Array.from({ length: steps.length }, (_, i) => i + 1));
    });

    it("asks at least the scale and language questions", () => {
      expect(steps.length).toBeGreaterThanOrEqual(5);
      expect(onboarding).toContain("variable: wordCountEstimate");
      expect(onboarding).toContain("variable: targetLanguages");
    });

    it("gives every step a prompt and a variable", () => {
      const blocks = onboarding.split(/^### Step \d+$/m).slice(1);
      for (const block of blocks) {
        expect(block).toMatch(/^- prompt: /m);
        expect(block).toMatch(/^- variable: /m);
      }
    });

    it("flags word count as the decisive input", () => {
      // Every structural recommendation in the steering depends on scale, so the
      // onboarding has to say so rather than treating it as one field of many.
      const scaleStep = onboarding
        .split(/^### Step \d+$/m)
        .find((block) => block.includes("variable: wordCountEstimate"));
      expect(scaleStep).toBeDefined();
      expect(scaleStep).toMatch(/最重要/);
    });
  });

  describe("References", () => {
    const references = power.slice(power.indexOf("## 參考資料（References）"));
    const entries = [...references.matchAll(/^(\d+)\. \*\*/gm)].map((m) => Number(m[1]));

    it("numbers reference entries consecutively from 1", () => {
      expect(entries.length).toBeGreaterThan(20);
      expect(entries).toEqual(Array.from({ length: entries.length }, (_, i) => i + 1));
    });

    it("gives every entry a URL, a description and a verification status", () => {
      const blocks = references.split(/^\d+\. \*\*/m).slice(1);
      expect(blocks.length).toBe(entries.length);
      for (const block of blocks) {
        expect(block).toMatch(/^\s+- URL: https:\/\//m);
        expect(block).toMatch(/^\s+- 說明: /m);
        expect(block).toMatch(/^\s+- 驗證狀態: /m);
      }
    });

    it("cites the official sources behind the tool-specific claims", () => {
      for (const domain of [
        "github.com/inkle/ink",
        "yarnspinner.dev",
        "renpy.org",
        "twinery.org",
        "articy.com",
        "unicode.org",
        "gameaccessibilityguidelines.com",
        "eur-lex.europa.eu",
        "globalratings.com",
      ]) {
        expect(references).toContain(domain);
      }
    });
  });
});

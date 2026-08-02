import { describe, expect, it } from "vitest";
import { listSteeringFiles, readJson } from "./helpers";

interface KiroHook {
  name: string;
  version: string;
  description: string;
  when: { type: string };
  then: { type: string; prompt: string };
}

interface LegacyHookFile {
  version: string;
  hooks: Array<{
    name: string;
    trigger: string;
    action: { type: string; prompt: string };
  }>;
}

/**
 * Two hook forms ship because Kiro accepts two shapes and which one a given
 * build takes is not something this repository can determine. Keeping two copies
 * of a 7,000 character prompt is exactly the kind of duplication that silently
 * diverges, so the sync is asserted rather than trusted.
 */
describe("hooks", () => {
  const whenThen = readJson<KiroHook>("hooks/pre-narrative-tool.kiro.hook");
  const hooksArray = readJson<LegacyHookFile>("hooks/narrative-expert-guidance.json");
  const prompt = whenThen.then.prompt;

  it("uses the when/then shape in the .kiro.hook file", () => {
    expect(whenThen.when.type).toBe("promptSubmit");
    expect(whenThen.then.type).toBe("askAgent");
    expect(whenThen.name).toBeTruthy();
    expect(whenThen.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(whenThen.description).toBeTruthy();
  });

  it("uses the version plus hooks array shape in the .json file", () => {
    // This is the shape documented for .kiro/hooks/*.json, with PascalCase
    // trigger names and an action object.
    expect(hooksArray.version).toBe("v1");
    expect(hooksArray.hooks).toHaveLength(1);
    expect(hooksArray.hooks[0]!.trigger).toBe("UserPromptSubmit");
    expect(hooksArray.hooks[0]!.action.type).toBe("agent");
  });

  it("keeps both prompts byte-identical", () => {
    expect(hooksArray.hooks[0]!.action.prompt).toBe(prompt);
  });

  it("keeps both names identical", () => {
    expect(hooksArray.hooks[0]!.name).toBe(whenThen.name);
  });

  it("routes to every steering file that exists", () => {
    for (const file of listSteeringFiles()) {
      expect(prompt, `no routing entry for ${file}`).toContain(`- ${file} ->`);
    }
  });

  it("routes to no steering file that does not exist", () => {
    const routed = [...prompt.matchAll(/^- ([a-z][a-z-]+\.md) ->/gm)].map((m) => m[1]!);
    const onDisk = listSteeringFiles();
    for (const file of routed) {
      expect(onDisk, `routing entry for missing file ${file}`).toContain(file);
    }
    expect(routed.length).toBe(onDisk.length);
  });

  it("names the entry document as always-first", () => {
    expect(prompt).toMatch(/- advisory-engagement\.md -> ALWAYS read this first/);
  });

  it("states the advisory posture rather than a code-generation posture", () => {
    expect(prompt).toContain("NOT A CONTENT GENERATOR");
    expect(prompt).toContain("ASK FOR THE SCALE FIRST");
    expect(prompt).toContain("NEVER GUESS TOOL BEHAVIOUR");
    expect(prompt).toContain("HAS NO TOOL LAYER");
  });

  it("carries the immediate red flags and the proactive warnings", () => {
    expect(prompt).toContain("IMMEDIATE RED FLAGS");
    expect(prompt).toContain("WARNINGS TO RAISE PROACTIVELY EVEN IF NOT ASKED");
    const redFlagBlock = prompt
      .split("IMMEDIATE RED FLAGS")[1]!
      .split("WARNINGS TO RAISE PROACTIVELY")[0]!;
    // The three red flags are the ones that fail silently and get more expensive
    // with delay; they are the reason the hook exists at all.
    expect([...redFlagBlock.matchAll(/^\d+\. /gm)]).toHaveLength(3);
  });

  it("stays ASCII-only so JSON escaping cannot corrupt it", () => {
    // The sibling Power deliberately avoids non-ASCII in hook prompts. A stray
    // wide arrow or section sign is the kind of thing that survives review and
    // then breaks on a different parser.
    const nonAscii = [...prompt].filter((ch) => ch.charCodeAt(0) > 127);
    expect(nonAscii.join(""), "non-ASCII characters in hook prompt").toBe("");
  });

  it("uses plain arrows in the routing list", () => {
    expect(prompt).not.toContain("→");
  });
});

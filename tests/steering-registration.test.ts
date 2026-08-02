import { describe, expect, it } from "vitest";
import { STEERING_ORDER, listSteeringFiles, read } from "./helpers";

/**
 * The drift this catches is real and easy to miss: a steering file gets added or
 * renamed, the POWER.md index is not updated, and the Power silently stops
 * routing to it. Nothing else in the repo would notice.
 */
describe("steering registration", () => {
  const power = read("POWER.md");
  const steeringSection = power.slice(
    power.indexOf("## Steering"),
    power.indexOf("## 技術棧建議"),
  );
  const onDisk = listSteeringFiles();
  const indexed = [...steeringSection.matchAll(/^### (.+\.md)$/gm)].map((m) => m[1]!);

  it("indexes every steering file that exists on disk", () => {
    expect([...indexed].sort()).toEqual(onDisk);
  });

  it("has no index entry without a corresponding file", () => {
    for (const name of indexed) {
      expect(onDisk).toContain(name);
    }
  });

  it("matches the expected 14-file set", () => {
    expect(onDisk).toEqual([...STEERING_ORDER].sort());
  });

  it("lists entries in the documented order", () => {
    expect(indexed).toEqual([...STEERING_ORDER]);
  });

  it("gives every entry a file, a trigger and a description", () => {
    const blocks = steeringSection.split(/^### .+\.md$/m).slice(1);
    expect(blocks.length).toBe(indexed.length);
    blocks.forEach((block, i) => {
      const name = indexed[i]!;
      expect(block, `${name} file line`).toMatch(
        new RegExp(`^- file: steering/${name.replace(".", "\\.")}$`, "m"),
      );
      expect(block, `${name} trigger line`).toMatch(/^- trigger: /m);
      expect(block, `${name} description line`).toMatch(/^- description: /m);
    });
  });

  it("names advisory-engagement.md as the mandatory first read", () => {
    // Steering-first only works if the entry document says which file is the
    // entry point. Hooks do not fire inside subagents, so this cannot be
    // enforced by tooling alone.
    expect(indexed[0]).toBe("advisory-engagement.md");
    const firstBlock = steeringSection.split(/^### .+\.md$/m)[1] ?? "";
    expect(firstBlock).toMatch(/第一份必讀/);
  });

  it("writes triggers as keyword pools rather than one-liners", () => {
    // The trigger text is what an agent matches a user request against, so a
    // terse trigger means the file never gets loaded.
    const blocks = steeringSection.split(/^### .+\.md$/m).slice(1);
    blocks.forEach((block, i) => {
      const trigger = /^- trigger: (.+)$/m.exec(block)?.[1] ?? "";
      if (indexed[i] === "language-zh-tw.md") return; // always applies, no keyword pool
      expect(trigger.length, `${indexed[i]} trigger too short`).toBeGreaterThan(40);
    });
  });
});

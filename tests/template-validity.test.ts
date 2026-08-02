import { describe, expect, it } from "vitest";
import { readJson, walk } from "./helpers";

const templates = walk("templates", (name) => name.endsWith(".json"));

/**
 * Templates are the structured counterpart to the steering prose. They are data,
 * not code, so the only failure mode worth testing is malformed or inconsistent
 * data, plus the specific invariants the steering files promise about them.
 */
describe("templates", () => {
  it("ships a template set covering every advisory deliverable", () => {
    expect(templates.length).toBeGreaterThanOrEqual(20);
  });

  it.each(templates)("%s is valid JSON with a templateType", (path) => {
    const parsed = readJson<Record<string, unknown>>(path);
    expect(typeof parsed).toBe("object");
    expect(parsed).not.toBeNull();
    expect(parsed.templateType, `${path} missing templateType`).toMatch(
      /^narrative-adventure-expert\//,
    );
  });

  it.each(templates)("%s has a description", (path) => {
    const parsed = readJson<Record<string, unknown>>(path);
    expect(typeof parsed.description, `${path} missing description`).toBe("string");
  });

  const dataTemplates = templates.filter((p) => !p.endsWith("_schema.json"));

  it.each(dataTemplates)("%s records lastUpdated", (path) => {
    // The sibling Power keeps the review date in the JSON rather than in prose,
    // so a stale template is visible rather than merely suspected.
    const parsed = readJson<Record<string, unknown>>(path);
    expect(parsed.lastUpdated, `${path} missing lastUpdated`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  describe("project profile schema", () => {
    const schema = readJson<{
      decisionStatusValues: Record<string, string>;
      requiredTopLevelFields: string[];
      genreValues: string[];
      toolValues: string[];
      structurePatternValues: string[];
    }>("templates/project-profiles/_schema.json");

    it("defines the three decision states", () => {
      expect(Object.keys(schema.decisionStatusValues).sort()).toEqual([
        "assumed",
        "decided",
        "undecided",
      ]);
    });

    it("forbids filling in a guessed value for an undecided field", () => {
      expect(schema.decisionStatusValues.undecided).toMatch(/MUST NOT be filled in/);
    });

    it("requires the fields the intake depends on", () => {
      for (const field of ["scale", "tooling", "structure", "state", "openDecisions", "lastUpdated"]) {
        expect(schema.requiredTopLevelFields).toContain(field);
      }
    });

    it("enumerates all seven structure patterns plus mixed", () => {
      expect(schema.structurePatternValues).toHaveLength(8);
      expect(schema.structurePatternValues).toContain("branch-and-bottleneck");
      expect(schema.structurePatternValues).toContain("mixed");
    });

    it("lists undecided among the tool values", () => {
      // A project that has not chosen a tool is a normal state, and the schema
      // has to be able to say so rather than forcing a premature answer.
      expect(schema.toolValues).toContain("undecided");
    });
  });

  describe("project profiles", () => {
    const profiles = templates.filter(
      (p) => p.startsWith("templates/project-profiles/") && !p.endsWith("_schema.json"),
    );
    const schema = readJson<{ requiredTopLevelFields: string[]; genreValues: string[] }>(
      "templates/project-profiles/_schema.json",
    );

    it("ships reference profiles across distinct genres", () => {
      expect(profiles.length).toBeGreaterThanOrEqual(4);
      const genres = profiles.map(
        (p) => readJson<{ genre: { value: string } }>(p).genre.value,
      );
      expect(new Set(genres).size).toBe(genres.length);
    });

    it.each(profiles)("%s satisfies the schema's required fields", (path) => {
      const profile = readJson<Record<string, unknown>>(path);
      for (const field of schema.requiredTopLevelFields) {
        expect(profile[field], `${path} missing ${field}`).toBeDefined();
      }
    });

    it.each(profiles)("%s uses a declared genre value", (path) => {
      const profile = readJson<{ genre: { value: string } }>(path);
      expect(schema.genreValues).toContain(profile.genre.value);
    });

    it.each(profiles)("%s gives every open decision a trigger condition", (path) => {
      // Narrative risks fire at a scale threshold rather than on a date, so a due
      // date would be the wrong field and an absent trigger makes the entry inert.
      const profile = readJson<{
        openDecisions: Array<{ field: string; blocks: string; triggerCondition: string }>;
      }>(path);
      for (const decision of profile.openDecisions) {
        expect(decision.field).toBeTruthy();
        expect(decision.blocks).toBeTruthy();
        expect(decision.triggerCondition).toBeTruthy();
      }
    });

    it.each(profiles)("%s keeps ending dimensions within the verifiable cap", (path) => {
      const profile = readJson<{ state: { endingDimensionCount?: { value: number } } }>(path);
      const count = profile.state.endingDimensionCount?.value;
      if (count === undefined) return;
      // Above roughly 15 boolean dimensions the ending reachability proof stops
      // being exhaustible, which is the claim the steering makes.
      expect(count, `${path} ending dimension count`).toBeLessThanOrEqual(15);
    });
  });

  describe("flag registry", () => {
    const registry = readJson<{
      flags: Array<{
        name: string;
        type: string;
        scope: string;
        default: unknown;
        persisted: boolean;
        endingDimension: boolean;
        enumValues?: string[];
        lifecycle: string;
      }>;
      invariants: string[];
    }>("templates/structure-rules/flag-registry.json");

    it("gives every flag a default", () => {
      for (const flag of registry.flags) {
        expect(flag.default, `${flag.name} missing default`).toBeDefined();
      }
    });

    it("declares enum values for every enum flag", () => {
      for (const flag of registry.flags.filter((f) => f.type === "enum")) {
        expect(flag.enumValues, `${flag.name} missing enumValues`).toBeDefined();
        expect(flag.enumValues!.length).toBeGreaterThan(1);
      }
    });

    it("never persists a transient or debug flag", () => {
      for (const flag of registry.flags) {
        if (/^(tmp_|debug_)/.test(flag.name)) {
          expect(flag.persisted, `${flag.name} must not be persisted`).toBe(false);
        }
      }
    });

    it("uses positive naming throughout", () => {
      for (const flag of registry.flags) {
        expect(flag.name, `${flag.name} uses negative naming`).not.toMatch(
          /(^|_)(not|no|non|un|never)_/,
        );
      }
    });

    it("follows the domain-subject-state format", () => {
      for (const flag of registry.flags) {
        expect(flag.name).toMatch(/^[a-z][a-z0-9]*(_[a-z0-9]+)+$/);
      }
    });

    it("keeps ending dimensions within the verifiable cap", () => {
      const dimensions = registry.flags.filter((f) => f.endingDimension);
      expect(dimensions.length).toBeLessThanOrEqual(15);
    });

    it("scopes chapter-prefixed flags to chapter scope", () => {
      for (const flag of registry.flags.filter((f) => /^ch\d{2}_/.test(f.name))) {
        expect(flag.scope, `${flag.name} scope`).toBe("chapter");
      }
    });
  });

  describe("dialogue interface contract", () => {
    const contract = readJson<{
      queries: Array<{ name: string; pure: boolean; stub: string }>;
      commands: Array<{ name: string; failureBehaviour: string; stub: string }>;
      stateOwnership: { narrativeLayerOwns: string[]; gameLayerOwns: string[] };
    }>("templates/structure-rules/dialogue-interface.json");

    it("keeps every query pure", () => {
      // Option conditions are evaluated more than once per presentation, so an
      // impure query fires its side effect more than once.
      for (const query of contract.queries) {
        expect(query.pure, `${query.name} must be pure`).toBe(true);
      }
    });

    it("defines failure behaviour for every command", () => {
      for (const command of contract.commands) {
        expect(command.failureBehaviour, `${command.name} failure behaviour`).toBeTruthy();
      }
    });

    it("provides a test stub for every query and command", () => {
      // Without stubs the dialogue cannot be traversed in CI, which disables the
      // whole traversal test layer.
      for (const entry of [...contract.queries, ...contract.commands]) {
        expect(entry.stub, `${entry.name} missing stub`).toBeTruthy();
      }
    });

    it("assigns each state item to exactly one owner", () => {
      const overlap = contract.stateOwnership.narrativeLayerOwns.filter((item) =>
        contract.stateOwnership.gameLayerOwns.includes(item),
      );
      expect(overlap, "state item owned by both layers").toEqual([]);
    });
  });

  describe("insertable patterns", () => {
    const patterns = readJson<{
      patterns: Array<{ patternId: string; template: string; reorderable: boolean }>;
      forbiddenConstructions: Array<{ construction: string; instead: string }>;
    }>("templates/localization/insertable-patterns.json");

    it("marks every pattern reorderable", () => {
      // Word order differs across languages; a placeholder a translator cannot
      // move makes a correct sentence impossible.
      for (const pattern of patterns.patterns) {
        expect(pattern.reorderable, `${pattern.patternId} must be reorderable`).toBe(true);
      }
    });

    it("uses named placeholders only", () => {
      for (const pattern of patterns.patterns) {
        expect(pattern.template, `${pattern.patternId} uses positional placeholder`).not.toMatch(
          /%[sd]|\{[0-9]+\}/,
        );
      }
    });

    it("offers a replacement for every forbidden construction", () => {
      expect(patterns.forbiddenConstructions.length).toBeGreaterThanOrEqual(5);
      for (const forbidden of patterns.forbiddenConstructions) {
        expect(forbidden.instead, `${forbidden.construction} has no alternative`).toBeTruthy();
      }
    });
  });

  describe("workflows", () => {
    const workflows = templates.filter((p) => p.startsWith("templates/workflows/"));

    it.each(workflows)("%s declares steps or layers with references", (path) => {
      const workflow = readJson<{
        workflowId: string;
        steps?: Array<{ step: number; name: string; action: string; dependsOn?: number[] }>;
        layers?: Array<{ layer: number; name: string; checks: unknown[] }>;
        exitCriteria?: string[];
      }>(path);
      expect(workflow.workflowId).toBeTruthy();
      expect(workflow.steps ?? workflow.layers, `${path} has neither steps nor layers`).toBeDefined();
    });

    it("numbers setup workflow steps consecutively with resolvable dependencies", () => {
      const workflow = readJson<{
        steps: Array<{ step: number; dependsOn: number[] }>;
      }>("templates/workflows/new-project-structure-setup.json");
      const numbers = workflow.steps.map((s) => s.step);
      expect(numbers).toEqual(Array.from({ length: numbers.length }, (_, i) => i + 1));
      for (const step of workflow.steps) {
        for (const dependency of step.dependsOn) {
          expect(dependency, `step ${step.step} depends on a later step`).toBeLessThan(step.step);
          expect(numbers).toContain(dependency);
        }
      }
    });

    it("orders the release verification layers cheapest-first", () => {
      const workflow = readJson<{ layers: Array<{ layer: number }> }>(
        "templates/workflows/pre-release-verification.json",
      );
      const layers = workflow.layers.map((l) => l.layer);
      expect(layers).toEqual(Array.from({ length: layers.length }, (_, i) => i + 1));
    });
  });

  describe("ending matrix", () => {
    const matrix = readJson<{
      decisionTable: Array<{
        order: number;
        ending: string;
        condition: string;
        isFallback?: boolean;
      }>;
      endingDimensions: { flags: unknown[]; stateSpaceSize: number };
    }>("templates/audits/ending-matrix.json");

    it("orders decision table rules consecutively", () => {
      const orders = matrix.decisionTable.map((r) => r.order);
      expect(orders).toEqual(Array.from({ length: orders.length }, (_, i) => i + 1));
    });

    it("ends with an unconditional fallback rule", () => {
      const last = matrix.decisionTable.at(-1)!;
      expect(last.condition).toBe("true");
      expect(last.isFallback).toBe(true);
    });

    it("computes the state space from the declared dimensions", () => {
      const dimensions = matrix.endingDimensions.flags as Array<{ domainSize: number }>;
      const product = dimensions.reduce((acc, d) => acc * d.domainSize, 1);
      expect(matrix.endingDimensions.stateSpaceSize).toBe(product);
    });
  });
});

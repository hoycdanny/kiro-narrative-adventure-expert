import { describe, expect, it } from "vitest";

/**
 * Executable reference implementations of the algorithms specified in
 * steering/verification-policy.md sections 3 to 5.
 *
 * They live in the test suite rather than in a src/ layer because this Power
 * ships knowledge, not a tool. The purpose is to prove the specified algorithms
 * are correct and unambiguous, and to give an agent a working starting point
 * when a user asks for the checks to be run against a real project.
 */

// --- narrative graph model (verification-policy.md section 1) -----------------

interface Transition {
  from: string;
  to: string;
  /** undefined means an unconditional edge. */
  guard?: string;
  effects?: Record<string, unknown>;
  offersChoice?: boolean;
}

interface NarrativeGraph {
  nodes: string[];
  transitions: Transition[];
  entry: string[];
  terminal: string[];
}

// --- section 3.1: optimistic reachability -------------------------------------

function optimisticReachable(graph: NarrativeGraph): Set<string> {
  const visited = new Set<string>();
  const queue = [...graph.entry];
  while (queue.length > 0) {
    const node = queue.pop()!;
    if (visited.has(node)) continue;
    visited.add(node);
    for (const edge of graph.transitions) {
      if (edge.from === node) queue.push(edge.to);
    }
  }
  return visited;
}

// --- section 3.2: dead ends ---------------------------------------------------

type DeadEndKind = "no-outgoing" | "all-guarded";

function deadEnds(graph: NarrativeGraph): Array<{ node: string; kind: DeadEndKind }> {
  const result: Array<{ node: string; kind: DeadEndKind }> = [];
  for (const node of graph.nodes) {
    if (graph.terminal.includes(node)) continue;
    const outgoing = graph.transitions.filter((t) => t.from === node);
    if (outgoing.length === 0) {
      result.push({ node, kind: "no-outgoing" });
    } else if (outgoing.every((t) => t.guard !== undefined)) {
      result.push({ node, kind: "all-guarded" });
    }
  }
  return result;
}

// --- section 3.3: orphans -----------------------------------------------------

function orphans(graph: NarrativeGraph): string[] {
  const reachable = optimisticReachable(graph);
  return graph.nodes.filter((n) => !reachable.has(n));
}

// --- section 3.4: inescapable cycles -----------------------------------------

/** Tarjan strongly connected components. */
function stronglyConnectedComponents(graph: NarrativeGraph): string[][] {
  let index = 0;
  const indices = new Map<string, number>();
  const low = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const components: string[][] = [];

  const strongConnect = (node: string): void => {
    indices.set(node, index);
    low.set(node, index);
    index += 1;
    stack.push(node);
    onStack.add(node);

    for (const edge of graph.transitions.filter((t) => t.from === node)) {
      if (!indices.has(edge.to)) {
        strongConnect(edge.to);
        low.set(node, Math.min(low.get(node)!, low.get(edge.to)!));
      } else if (onStack.has(edge.to)) {
        low.set(node, Math.min(low.get(node)!, indices.get(edge.to)!));
      }
    }

    if (low.get(node) === indices.get(node)) {
      const component: string[] = [];
      let member: string;
      do {
        member = stack.pop()!;
        onStack.delete(member);
        component.push(member);
      } while (member !== node);
      components.push(component);
    }
  };

  for (const node of graph.nodes) {
    if (!indices.has(node)) strongConnect(node);
  }
  return components;
}

function inescapableCycles(graph: NarrativeGraph): string[][] {
  const selfLoop = (component: string[]) =>
    component.length === 1 &&
    graph.transitions.some((t) => t.from === component[0] && t.to === component[0]);

  return stronglyConnectedComponents(graph)
    .filter((component) => component.length > 1 || selfLoop(component))
    .filter((component) => {
      const internal = graph.transitions.filter(
        (t) => component.includes(t.from) && component.includes(t.to),
      );
      const writesFlags = internal.some(
        (t) => t.effects && Object.keys(t.effects).length > 0,
      );
      const offersChoice = internal.some((t) => t.offersChoice === true);
      return !writesFlags && !offersChoice;
    });
}

// --- section 4.2: flag consistency -------------------------------------------

interface FlagReference {
  flag: string;
  kind: "read" | "write";
}

function flagConsistency(declared: string[], references: FlagReference[]) {
  const declaredSet = new Set(declared);
  const read = new Set(references.filter((r) => r.kind === "read").map((r) => r.flag));
  const written = new Set(references.filter((r) => r.kind === "write").map((r) => r.flag));
  const used = new Set([...read, ...written]);
  const difference = (a: Set<string>, b: Set<string>) =>
    [...a].filter((x) => !b.has(x)).sort();

  return {
    undeclared: difference(used, declaredSet),
    readNeverWritten: difference(read, written),
    writeNeverRead: difference(written, read),
    declaredUnused: difference(declaredSet, used),
  };
}

// --- section 5.1: ending decision table --------------------------------------

interface EndingRule {
  ending: string;
  /** Predicate over an ending-dimension state. */
  condition: (state: Record<string, unknown>) => boolean;
  isFallback?: boolean;
}

/** Enumerates every combination of the declared ending dimensions. */
function enumerateStates(
  dimensions: Record<string, unknown[]>,
): Array<Record<string, unknown>> {
  return Object.entries(dimensions).reduce<Array<Record<string, unknown>>>(
    (acc, [key, values]) => acc.flatMap((state) => values.map((v) => ({ ...state, [key]: v }))),
    [{}],
  );
}

function analyseDecisionTable(rules: EndingRule[], dimensions: Record<string, unknown[]>) {
  const states = enumerateStates(dimensions);
  const counts = new Map(rules.map((r) => [r.ending, 0]));

  for (const state of states) {
    const winner = rules.find((rule) => rule.condition(state));
    if (winner) counts.set(winner.ending, counts.get(winner.ending)! + 1);
  }

  return {
    stateCount: states.length,
    complete: states.every((state) => rules.some((rule) => rule.condition(state))),
    hasFallback: rules.some((r) => r.isFallback && r.condition({})),
    unreachable: rules.filter((r) => counts.get(r.ending) === 0).map((r) => r.ending),
    shares: Object.fromEntries(
      [...counts].map(([ending, count]) => [ending, count / states.length]),
    ),
  };
}

// --- fixtures ----------------------------------------------------------------

/** A graph carrying one of every defect the steering describes. */
const defectiveGraph: NarrativeGraph = {
  nodes: [
    "ch01_open",
    "ch01_choice",
    "ch02_arrival",
    "ch02_alley", // no-outgoing dead end
    "ch03_gate", // all-guarded dead end
    "ch03_pass",
    "ch04_loop_a", // inescapable cycle with ch04_loop_b
    "ch04_loop_b",
    "ch09_cellar_intro", // orphan subgraph
    "ch09_cellar_exit",
    "end_good",
  ],
  transitions: [
    { from: "ch01_open", to: "ch01_choice" },
    { from: "ch01_choice", to: "ch02_arrival", offersChoice: true, effects: { quest_a: true } },
    { from: "ch01_choice", to: "ch02_alley", offersChoice: true },
    { from: "ch02_arrival", to: "ch03_gate" },
    { from: "ch03_gate", to: "ch03_pass", guard: "hasItem('pass')" },
    { from: "ch03_gate", to: "ch04_loop_a", guard: "trust >= 2" },
    { from: "ch03_pass", to: "end_good" },
    { from: "ch04_loop_a", to: "ch04_loop_b" },
    { from: "ch04_loop_b", to: "ch04_loop_a" },
    { from: "ch09_cellar_intro", to: "ch09_cellar_exit" },
    { from: "ch09_cellar_exit", to: "ch09_cellar_intro" },
  ],
  entry: ["ch01_open"],
  terminal: ["end_good"],
};

/** The same shape with every defect corrected. */
const healthyGraph: NarrativeGraph = {
  nodes: ["ch01_open", "ch01_choice", "ch02_arrival", "ch02_alley", "end_good", "end_bad"],
  transitions: [
    { from: "ch01_open", to: "ch01_choice" },
    { from: "ch01_choice", to: "ch02_arrival", offersChoice: true, effects: { quest_a: true } },
    { from: "ch01_choice", to: "ch02_alley", offersChoice: true, effects: { quest_a: false } },
    { from: "ch02_arrival", to: "end_good" },
    { from: "ch02_alley", to: "end_bad" },
  ],
  entry: ["ch01_open"],
  terminal: ["end_good", "end_bad"],
};

// --- tests -------------------------------------------------------------------

describe("optimistic reachability (section 3.1)", () => {
  it("reaches every node in a healthy graph", () => {
    expect(optimisticReachable(healthyGraph).size).toBe(healthyGraph.nodes.length);
  });

  it("ignores guards, producing an upper bound on reachability", () => {
    // ch03_pass sits behind a guard and is still counted. That is deliberate:
    // the result is a superset, which is what makes the orphan conclusion exact.
    expect(optimisticReachable(defectiveGraph).has("ch03_pass")).toBe(true);
  });

  it("honours multiple entry points", () => {
    const withChapterSelect: NarrativeGraph = {
      ...defectiveGraph,
      entry: ["ch01_open", "ch09_cellar_intro"],
    };
    // Declaring chapter starts as entries removes what would otherwise be a
    // false orphan report for a shipped chapter-select feature.
    expect(orphans(withChapterSelect)).toEqual([]);
  });
});

describe("dead end detection (section 3.2)", () => {
  it("finds nothing in a healthy graph", () => {
    expect(deadEnds(healthyGraph)).toEqual([]);
  });

  it("does not report terminal nodes as dead ends", () => {
    // Without an explicit ending marker, endings and dead ends are identical on
    // the graph, which is why the marker is a prerequisite for this check.
    expect(deadEnds(healthyGraph).map((d) => d.node)).not.toContain("end_good");
  });

  it("separates no-outgoing from all-guarded", () => {
    const found = deadEnds(defectiveGraph);
    expect(found).toContainEqual({ node: "ch02_alley", kind: "no-outgoing" });
    expect(found).toContainEqual({ node: "ch03_gate", kind: "all-guarded" });
  });

  it("treats an unmarked ending as a dead end, demonstrating the prerequisite", () => {
    const unmarked: NarrativeGraph = { ...healthyGraph, terminal: [] };
    expect(deadEnds(unmarked).map((d) => d.node)).toContain("end_good");
  });
});

describe("orphan detection (section 3.3)", () => {
  it("finds the unreachable subgraph and nothing else", () => {
    expect(orphans(defectiveGraph)).toEqual(["ch09_cellar_intro", "ch09_cellar_exit"]);
  });

  it("reports an entire subgraph rather than a single node", () => {
    // Subgraphs matter more than single orphans: they represent written content
    // that no player can reach.
    expect(orphans(defectiveGraph).length).toBeGreaterThan(1);
  });
});

describe("inescapable cycle detection (section 3.4)", () => {
  it("does not flag a cycle that offers a choice", () => {
    const hub: NarrativeGraph = {
      nodes: ["hub", "spoke_a", "spoke_b"],
      transitions: [
        { from: "hub", to: "spoke_a", offersChoice: true },
        { from: "hub", to: "spoke_b", offersChoice: true },
        { from: "spoke_a", to: "hub" },
        { from: "spoke_b", to: "hub" },
      ],
      entry: ["hub"],
      terminal: [],
    };
    // Hub structures are cyclic by design. The defect is a cycle the player
    // cannot leave, not a cycle as such.
    expect(inescapableCycles(hub)).toEqual([]);
  });

  it("does not flag a cycle that writes a flag", () => {
    const progressing: NarrativeGraph = {
      nodes: ["a", "b"],
      transitions: [
        { from: "a", to: "b", effects: { counter: 1 } },
        { from: "b", to: "a" },
      ],
      entry: ["a"],
      terminal: [],
    };
    expect(inescapableCycles(progressing)).toEqual([]);
  });

  it("flags a cycle with no choice and no flag write", () => {
    const found = inescapableCycles(defectiveGraph).map((c) => [...c].sort());
    expect(found).toContainEqual(["ch04_loop_a", "ch04_loop_b"]);
  });

  it("reports an orphan cycle too, since the check is independent of reachability", () => {
    // The cellar pair is both unreachable and inescapable. Both findings are
    // correct and worth reporting separately: fixing the orphan by adding an
    // inbound edge would leave a genuine soft-lock behind.
    const found = inescapableCycles(defectiveGraph).map((c) => [...c].sort());
    expect(found).toContainEqual(["ch09_cellar_exit", "ch09_cellar_intro"]);
    expect(found).toHaveLength(2);
  });
});

describe("flag consistency (section 4.2)", () => {
  it("passes a consistent set", () => {
    const result = flagConsistency(
      ["quest_a", "trust_b"],
      [
        { flag: "quest_a", kind: "write" },
        { flag: "quest_a", kind: "read" },
        { flag: "trust_b", kind: "write" },
        { flag: "trust_b", kind: "read" },
      ],
    );
    expect(result).toEqual({
      undeclared: [],
      readNeverWritten: [],
      writeNeverRead: [],
      declaredUnused: [],
    });
  });

  it("catches a typo as an undeclared flag", () => {
    // The failure this prevents: a misspelled flag becomes a legal new variable
    // that resolves to its default forever, with no error raised.
    const result = flagConsistency(
      ["quest_mira_rescued"],
      [
        { flag: "quest_mira_rescued", kind: "write" },
        { flag: "quest_mira_recued", kind: "read" },
      ],
    );
    expect(result.undeclared).toEqual(["quest_mira_recued"]);
  });

  it("distinguishes read-never-written from write-never-read", () => {
    const result = flagConsistency(
      ["knowledge_x", "trust_y", "world_z"],
      [
        { flag: "knowledge_x", kind: "read" },
        { flag: "trust_y", kind: "write" },
      ],
    );
    // Different causes: a read with no write means a branch never fires; a write
    // with no read means a choice has no effect, which is a lapsed false choice.
    expect(result.readNeverWritten).toEqual(["knowledge_x"]);
    expect(result.writeNeverRead).toEqual(["trust_y"]);
    expect(result.declaredUnused).toEqual(["world_z"]);
  });
});

describe("ending decision table (section 5.1)", () => {
  const dimensions = {
    rescued: ["failed", "saved_costly", "saved_clean"],
    trust: ["wary", "warm", "bonded"],
    truth: [true, false],
  };

  it("confirms completeness when a fallback exists", () => {
    const rules: EndingRule[] = [
      { ending: "end_reconciled", condition: (s) => s.trust === "bonded" && s.truth === true },
      { ending: "end_alone", condition: () => true, isFallback: true },
    ];
    const analysis = analyseDecisionTable(rules, dimensions);
    expect(analysis.stateCount).toBe(18);
    expect(analysis.complete).toBe(true);
    expect(analysis.hasFallback).toBe(true);
    expect(analysis.unreachable).toEqual([]);
  });

  it("detects incompleteness when no fallback exists", () => {
    const rules: EndingRule[] = [
      { ending: "end_reconciled", condition: (s) => s.trust === "bonded" },
    ];
    expect(analyseDecisionTable(rules, dimensions).complete).toBe(false);
  });

  it("detects a shadowed ending", () => {
    const rules: EndingRule[] = [
      // Broad rule placed first swallows every state the specific rule wanted.
      { ending: "end_departed", condition: (s) => s.trust === "bonded" },
      { ending: "end_reconciled", condition: (s) => s.trust === "bonded" && s.truth === true },
      { ending: "end_alone", condition: () => true, isFallback: true },
    ];
    expect(analyseDecisionTable(rules, dimensions).unreachable).toEqual(["end_reconciled"]);
  });

  it("clears the shadowing once the specific rule is ordered first", () => {
    const rules: EndingRule[] = [
      { ending: "end_reconciled", condition: (s) => s.trust === "bonded" && s.truth === true },
      { ending: "end_departed", condition: (s) => s.trust === "bonded" },
      { ending: "end_alone", condition: () => true, isFallback: true },
    ];
    expect(analyseDecisionTable(rules, dimensions).unreachable).toEqual([]);
  });

  it("quantifies an over-broad fallback", () => {
    const rules: EndingRule[] = [
      { ending: "end_reconciled", condition: (s) => s.trust === "bonded" && s.truth === true },
      { ending: "end_alone", condition: () => true, isFallback: true },
    ];
    const analysis = analyseDecisionTable(rules, dimensions);
    // 15 of 18 states land on the fallback. Not a defect in itself, but it means
    // the fallback is the de facto main ending and needs matching investment.
    expect(analysis.shares.end_alone).toBeCloseTo(15 / 18);
    expect(analysis.shares.end_alone).toBeGreaterThan(0.6);
  });

  it("keeps the enumerated space small enough to exhaust", () => {
    // The claim the steering makes: restricting exploration to the dimensions the
    // table actually reads is what makes an otherwise infeasible proof cheap.
    const size = Object.values(dimensions).reduce((acc, values) => acc * values.length, 1);
    expect(size).toBeLessThan(32768);
  });
});

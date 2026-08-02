# Narrative & Adventure Game Systems Expert

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> Note on language availability: README files are available in 5 languages. Steering files (domain knowledge) are written in Traditional Chinese and deliberately retain English technical terms — tool vocabulary such as `knot`, `divert`, `weave`, `gather`, `line tag`, `string table` and `#line:` is kept verbatim, because those exact strings are what you need to search the official documentation of Ink, Yarn Spinner, Twine and Ren'Py. The Power responds in your language regardless of the steering file language. If you hit a language barrier, please open an issue.

Turn your IDE into a narrative systems advisor. This Power covers the structural side of branching narrative: which branching pattern still holds at your target word count, how to design flags so the state space stays verifiable, where consequences actually land, how endings converge, what breaks player saves when you ship a content update, and what has to be in place before a second language is possible.

It is **engine and tool agnostic**. Ink, Yarn Spinner, Twine, Ren'Py, articy:draft, engine-native systems and custom formats are all treated as inputs to the analysis and as objects of trade-off comparison, not as prerequisites.

> Key Concepts: **Node** — one unit of narrative flow (a Twine passage, an Ink knot, a Yarn node, a Ren'Py label). **Flag** — a variable recording narrative state. **Convergence point** — where branches rejoin (an Ink gather). **Dead end** — a non-ending node the player cannot leave; a defect. **Orphan** — content unreachable from any entry point; a defect. **Line ID** — a stable key for a translatable line, decoupled from its text. **False choice** — a choice whose options produce no difference in state or content. **Ending dimension** — a flag the ending decision table reads; the count of these determines whether ending reachability can be proved.

## What this Power is

This is a **structure advisor**, not a content generator. When you ask for a branch, it first tells you what that branch costs to maintain and verify at your target scale, then shows you a shape that stays workable.

That distinction shapes every answer:

| | Content generator | This Power (Advisor) |
|---|---|---|
| Goal | More text, more branches, faster | A structure that still bends after the word count grows tenfold |
| Asked for a branch | Writes the branch | Asks for total volume and pattern first, because those decide whether the branch should exist |
| Asked for a number | Supplies a plausible value | Explains what determines the number, and what each option costs in content |
| Success | There is more content | The team knows what maintenance cost it accepted, and can verify the result |
| Deliverables | Script, dialogue, nodes | Gap assessment, risk register, refactor roadmap, verification specs |

Two lines run through everything here:

- **Structure versus content.** This Power judges whether a structure can be maintained and verified. Whether the story is good, or a choice interesting, is the writer's call. Both matter; conflating them means doing neither well.
- **Knowledge versus execution.** It gives you the reachability algorithm and the decision criteria. Running it needs code.

## What it will not do

There is no MCP server and no tool layer. The Power ships knowledge, decision frameworks, algorithms and checklists; it executes nothing. If you are wiring this into a multi-agent setup, relay these limits to users as stated rather than letting them assume otherwise.

- It will not write your story, characters or dialogue. That is a writer's job, and this Power does not vouch for content quality.
- It will not compile or run an Ink, Yarn, Twine or Ren'Py project.
- It will not scan your files. Ask it to "check my project for dead ends" and the correct answer is an algorithm plus a script outline, along with a note that it needs files or agent read access. It should not describe results it did not produce.
- It will not judge whether your story is good.
- It will not perform translation or assess translation quality.
- It will not advise on commercial tool licensing. Terms change; confirm with the vendor.
- It will not guarantee a platform certification pass or a particular age rating. Ratings are assigned by IARC, ESRB, PEGI and their peers.

It also does not give legal advice. Accessibility legislation such as the European Accessibility Act has verifiable dates, but whether a given game falls in scope depends on product form and national transposition, and that needs local counsel.

## Domain knowledge

14 steering files. Kiro loads the ones matching your task rather than all of them, so each file has a single responsibility.

| File | Covers |
|---|---|
| [advisory-engagement.md](steering/advisory-engagement.md) | **Read first.** Intake questions, gap assessment, risk register, refactor roadmap, responsibility boundaries |
| [narrative-general.md](steering/narrative-general.md) | Division of labour with the writer, cross-tool terminology, scale-to-pattern mapping, naming conventions, six baseline principles |
| [branching-structure.md](steering/branching-structure.md) | Seven structure patterns with content-volume and verification-path formulas, scale estimation, branch explosion control, refactoring cost |
| [flags-and-state.md](steering/flags-and-state.md) | Naming, type choice, scope layering, the flag registry, state space explosion, lifecycle, per-tool mechanisms |
| [dialogue-trees.md](steering/dialogue-trees.md) | Node models, dialogue state machine, six-tool comparison, Twine story format choice, migration cost, the interface contract with game state |
| [choice-consequence.md](steering/choice-consequence.md) | False choice detection, five consequence carriers, perceptibility, information sufficiency, save scumming, deferred consequences |
| [endings-and-convergence.md](steering/endings-and-convergence.md) | Ending count decisions, four convergence strategies compared by content cost, centralised decision tables, shadowed and over-broad endings |
| [pacing-and-puzzles.md](steering/pacing-and-puzzles.md) | Measurable pacing metrics, information reveal scheduling, puzzle coupling, hint layering, cross-branch pacing gaps, skip support |
| [save-and-persistence.md](steering/save-and-persistence.md) | Save boundaries, a 14-row table of which changes break saves, migration strategy, Ink callstack risk, save size |
| [content-pipeline.md](steering/content-pipeline.md) | Single source of truth, parallel writing boundaries, merge conflicts, flag change process, voice asset association, review layering |
| [localization-readiness.md](steering/localization-readiness.md) | Line IDs and string tables, insertable sentence patterns, ICU plural and select, expansion budget, handoff contract |
| [accessibility-and-comfort.md](steering/accessibility-and-comfort.md) | Verifiable text and subtitle specs, timed choice alternatives, content warnings, age rating declaration |
| [verification-policy.md](steering/verification-policy.md) | Reachability, dead ends, orphans, flag consistency, ending reachability proof, test layering, plus this Power's own staleness list |
| [language-zh-tw.md](steering/language-zh-tw.md) | Response language and terminology handling |

Three of these exist because narrative projects reliably break there and the failures are silent: `save-and-persistence.md`, `content-pipeline.md` and `accessibility-and-comfort.md`.

## Architecture

```
Developer (natural language)
    -> AI layer (intent, planning, response)
        -> Steering (domain knowledge; this Power)
            -> Templates (deliverable formats, machine-readable rules)

kiro-narrative-adventure-expert (knowledge layer)
├── POWER.md        Entry document: onboarding, steering index, tool matrix, references
├── steering/       14 domain knowledge files
├── templates/      20 JSON templates: profiles, rules, audits, advisory, localization, workflows
├── hooks/          Steering-first guidance hook, in both schema versions
└── tests/          Document consistency checks and executable reference algorithms
```

There is no `src/` and no `mcp.json`, because there is nothing to execute.

## Installation

Open Kiro, click the Powers icon in the left panel, click "+", choose "Add Custom Power", and select this project's root directory.

To verify: ask a narrative structure question and check that the reply names which steering file it used and quotes something specific from it. **If it cannot quote specifics, it did not actually read the file.**

### Optional: install the guidance hook

The hook reminds the AI to activate the Power and load the matching steering file before each response.

```bash
mkdir -p .kiro/hooks
cp hooks/narrative-expert-guidance.json .kiro/hooks/
```

Two forms ship, carrying a byte-identical prompt. `narrative-expert-guidance.json` uses the `version` plus `hooks` array form that `.kiro/hooks/*.json` is documented to take; `pre-narrative-tool.kiro.hook` uses the `when`/`then` form that the sibling Kiro Powers ship. Install whichever your Kiro build accepts — a test asserts the two stay in sync, so neither is more current than the other.

> **Hooks do not fire inside subagents.** If you are running this under a multi-agent pipeline that delegates through subagents, the hook will not trigger. Steering-first behaviour then rests on the Core Behaviors section of `POWER.md` and cannot be enforced by tooling.

## Usage

Describe your situation in natural language. Give it the word count if you know it — that single number changes most answers.

```
Our visual novel is aiming for about 200k characters. Should we use a tree or a graph?
We want seven endings. How much extra content is that?
We already have 150k characters written and now need Japanese and Korean. What is the damage?
Our branches have got out of hand and nobody wants to touch them. Where do we start?
Does adding this flag break existing player saves?
How do I prove every ending is actually reachable?
Is this choice a real choice?
```

## Demo: assessing a branching narrative

The example is a mid-production visual novel, but the same sequence applies to a point-and-click adventure, an RPG dialogue system or a web interactive fiction. The word count and language count change the answers; the steps do not.

### Phase 1 — establish scale and structure

```
We are making a visual novel. About 60k characters written, targeting 180k.
Branch-heavy, planning seven endings, Traditional Chinese now with Japanese and
Korean later. Assess our structure and tell us what will break first.
```

Expect the reply to ask for anything missing, then produce a gap assessment across twelve dimensions where every finding says **when it will surface** — mid-production, when a second language lands, at the first post-launch content update, at platform submission. That last field is the one you actually need to make a trade-off.

### Phase 2 — quantify the ending decision

```
Seven endings on a 180k-character budget. What does each convergence strategy cost?
```

You should get four strategies compared by content volume, and a figure for how much of it a single playthrough actually sees. Teams usually revise the plan at this point, which is the whole reason to ask before production rather than during it.

### Phase 3 — make the current state visible

```
We have no automated checks. What should we build first, and what will it find?
```

The answer should start with reachability and dead-end detection, because they are cheap and catch the defect classes that fail silently. Ask for the algorithms and you get them; `tests/verification-algorithms.test.ts` holds working reference implementations of reachability, dead-end classification, orphan detection, Tarjan cycle analysis, flag consistency and ending decision table analysis.

### Phase 4 — check the irreversible decisions

```
What decisions become expensive to change if we defer them?
```

The four that cannot be retrofitted cheaply are line IDs, the insertable sentence pattern list, the UI expansion budget, and how gender and number variation are expressed. Plus the save version field, which cannot be fixed by a patch once player saves exist.

### Phase 5 — verify before shipping

```
Give us a pre-release verification pass ordered by cost.
```

`templates/workflows/pre-release-verification.json` sets out eight layers, cheapest first, with an explicit split between findings that block a release and findings that are only reported.

## Templates

20 JSON templates. They are data, not code: deliverable formats, machine-readable rules, and the report structures the checks should produce.

| Directory | Contents |
|---|---|
| [project-profiles/](templates/project-profiles/) | Structural decisions as a single source of truth. Schema plus four reference profiles |
| [structure-rules/](templates/structure-rules/) | Flag registry, machine-checkable naming rules, dialogue interface contract |
| [audits/](templates/audits/) | Report formats for branch, choice, ending matrix and content declaration |
| [advisory/](templates/advisory/) | Gap assessment, risk register, refactor roadmap |
| [localization/](templates/localization/) | String table handoff contract, insertable sentence patterns |
| [workflows/](templates/workflows/) | Project setup, localization audit, pre-release verification |

The design point worth copying is in [project-profiles/_schema.json](templates/project-profiles/_schema.json): every decision carries `decided`, `assumed` or `undecided`, and an undecided field **must not be filled with a guess** — it goes to `openDecisions` with a trigger condition. Narrative risks fire at a scale threshold rather than on a date, so a trigger condition is more useful than a due date.

## Development

```bash
npm install
npm test          # document consistency plus reference algorithms
npm run typecheck
```

The suite checks what can actually go wrong in a knowledge repository: POWER.md structure and frontmatter, the steering index matching the files on disk, steering file conventions, hook prompt sync and routing coverage, template validity and invariants, cross-reference integrity including section numbers, staleness list completeness, README parallelism, and the verification algorithms themselves.

## Troubleshooting

| Problem | Resolution |
|---|---|
| The Power answers without reading steering | Ask it to name the file and quote a specific line. If it cannot, install the guidance hook |
| The hook never fires | Hooks do not fire inside subagents. Under a multi-agent pipeline, steering-first relies on `POWER.md` |
| It offers to scan the project | There is no tool layer. Ask for the algorithm and a script outline, then supply files or grant read access |
| Answers seem generic | Give it the word count and language count. Without scale, structural advice cannot be specific |
| A tool behaviour claim looks wrong | Trust your error message. Report it as an issue; the staleness list in `verification-policy.md` section 8.3 exists for exactly this |
| Advice on story quality is unhelpful | Out of scope by design. This Power covers structure; content is a writer's judgement |
| Tests fail after editing docs | Likely a cross-reference or the steering index. Run `npm test` for the specific assertion |

## Related

- [POWER.md](POWER.md) — entry document with the full steering index and reference list
- [CONTRIBUTING.md](CONTRIBUTING.md) — conventions for steering files, templates and translations
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

Source verification for the tool, standards and regulatory claims is in the `POWER.md` references section, with the time-sensitive subset tracked in `steering/verification-policy.md` section 8.3.

## License

MIT. See [LICENSE](LICENSE).

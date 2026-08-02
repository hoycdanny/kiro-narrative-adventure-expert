# Contributing to Narrative Adventure Expert Power

Thanks for considering a contribution. This is a Knowledge Base Power: it ships domain knowledge, not executable tooling. That shapes what a useful contribution looks like, so please read the conventions below before opening a pull request.

## How to Contribute

### Reporting Issues

The most valuable issue for this repository is **a claim that turned out to be wrong**. Steering files make specific assertions about Ink, Yarn Spinner, Twine, Ren'Py, articy:draft, accessibility guidelines and rating systems, and those assertions go stale as external software and standards move.

When reporting an incorrect claim, include:

- Which file and section states it
- What you actually observed, with the tool version
- The official source that contradicts it, if you have one

Claims outrank opinions here. The authority order is: your actual error message, then official documentation, then release notes and issue trackers, then industry guidance, then community sources. See `steering/verification-policy.md` section 8.1.

### Pull Requests

Before sending one:

1. Work against the latest `main`.
2. Check open and recently merged pull requests for overlap.
3. Open an issue first for anything substantial, so the scope can be agreed before you write.
4. Run `npm test`. The suite is document consistency checking, so it catches most structural mistakes.

### Content Guidelines

These are the conventions the test suite enforces, plus the ones it cannot.

**Steering files (`steering/`)**

- No YAML frontmatter. The first line is a level-one heading.
- A bilingual file purpose comment directly after the heading:
  `<!-- File Purpose / 本檔案用途: <one English sentence> / <one Traditional Chinese sentence> -->`
- Body prose in Traditional Chinese, with English technical terms retained verbatim. `knot`, `divert`, `weave`, `gather`, `line tag`, `string table`, `#line:`, `default`, `ScriptableObject` stay in English, because a reader needs those exact strings to search the official documentation.
- Refer to the person being helped as 開發者 or 使用者, consistently within a file.
- Sections numbered from `## 0.`, consecutive, ending with `## N. 相關指引`.
- Cross-reference sibling files in backticks with the section number: `` `flags-and-state.md` §3.3 ``. Bare filenames in prose are invisible to the cross-reference test.
- Use the terminology table in `narrative-general.md` section 2. If you introduce a new term, add it there.

**Quantify rather than describe.** This is the single most important content rule. "Maintenance cost is higher" is not useful; a growth formula and a verification path count is. Where a number cannot be derived, say what it depends on and how to measure it for a specific project.

**Do not invent numbers.** Every assertion that could expire carries a confidence level, and `UNVERIFIED` is an acceptable answer. A wrong number becomes a product specification. If you add an assertion that depends on external state, **add a row to the staleness list in `verification-policy.md` section 8.3 in the same pull request.** The list's completeness is what makes this Power trustworthy; an unlisted assertion that later expires is a process failure, not just one wrong line.

**Templates (`templates/`)**

- JSON only, in English, with a `templateType` of `narrative-adventure-expert/<name>-v<n>`.
- A `description` explaining what the template is for.
- A `lastUpdated` date on data templates. Schema files (`_schema.json`) are exempt.
- Reference the steering section a rule comes from, so the two do not drift apart.
- Every template must be referenced from at least one document, and every template path mentioned in a document must exist. Both directions are tested.

**Hooks (`hooks/`)**

- Two hook forms ship and their prompts must stay byte-identical. `narrative-expert-guidance.json` uses the `version` plus `hooks` array form documented for `.kiro/hooks/*.json`; `pre-narrative-tool.kiro.hook` uses the `when`/`then` form the sibling Powers ship. Neither is described as newer, because that ordering is not something this repository can verify.
- Edit the prompt in one file and regenerate the other rather than hand-editing both. A test asserts they match byte for byte.
- Prompts stay ASCII-only. A stray wide arrow or section sign survives review and then breaks on a different parser. Write `->` rather than an arrow glyph.
- If you add or rename a steering file, update the routing list. A test asserts routing covers every file exactly once.

**READMEs**

- Five languages: `README.md` (English), `README_ZH.md`, `README_CN.md`, `README_JP.md`, `README_KR.md`.
- The language switcher line must be byte-identical across all five and sit within the first five lines.
- The `##` section count must match across all five. A test enforces this, because a section added to one translation and not the others is the usual way these drift.
- Factual claims must agree. If you change the steering file count in one, change it in all five.

**Engine and tool neutrality**

This Power is deliberately not tied to one engine or toolchain. Contributions should treat Ink, Yarn Spinner, Twine, Ren'Py, articy:draft, engine-native systems and custom formats as comparable options. Tool-specific guidance is welcome as part of a comparison or as a documented pitfall; it should not become the assumed default.

### Commit Message Convention

```
<area>: <imperative summary>

<why, if not obvious from the summary>
```

Areas: `steering`, `templates`, `hooks`, `tests`, `readme`, `power`, `meta`.

```
steering: correct the Ink save state API name
templates: add trigger conditions to the risk register schema
tests: assert hook routing covers every steering file
```

If a change alters a factual claim, say what the new source is in the body.

### Running Tests

```bash
npm install
npm test              # document consistency and reference algorithms
npm run test:watch
npm run typecheck
```

What the suite covers:

| Test | Catches |
|---|---|
| `power-md-structure` | Missing frontmatter fields or sections, broken onboarding or reference formatting |
| `steering-registration` | A steering file added or renamed without updating the POWER.md index |
| `steering-conventions` | Frontmatter creeping back in, missing file purpose comments, non-consecutive sections, unquoted cross references |
| `hook-steering-sync` | The two hook prompts diverging, routing gaps, non-ASCII characters |
| `template-validity` | Malformed JSON, missing `templateType` or `lastUpdated`, violated template invariants |
| `cross-reference-integrity` | Dangling file and section references in either direction |
| `staleness-list` | An untracked externally versioned claim, or a malformed staleness row |
| `readme-i18n` | Translation drift in switcher, section count, facts, or links |
| `verification-algorithms` | The specified algorithms not actually working as described |

The last one is worth explaining: the algorithms in `verification-policy.md` sections 3 to 5 have executable reference implementations in `tests/verification-algorithms.test.ts`. If you change an algorithm's specification, change the implementation and its tests too. This is how the repository keeps its algorithmic claims honest without shipping a tool layer.

## Development Setup

Node.js 18 or later. There is no build step and no runtime dependency; TypeScript and Vitest exist only to test the documents.

## Project Structure

```
POWER.md            Entry document: onboarding, steering index, tool matrix, references
steering/           14 domain knowledge files
templates/          20 JSON templates
hooks/              Guidance hook, both schema versions
tests/              Document consistency checks and reference algorithms
README*.md          Five translations
```

There is no `src/` and no `mcp.json`, by design. If a contribution needs one, it probably belongs in a different kind of Power.

## Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

Contributions are accepted under the MIT license. See [LICENSE](LICENSE). You will be asked to confirm the licensing of your contribution.

import { describe, expect, it } from "vitest";
import { read } from "./helpers";

/**
 * The staleness list is the mechanism that keeps this Power honest about
 * time-sensitive claims. Its value depends entirely on completeness: if a claim
 * that later expires was never listed, the maintenance process failed rather
 * than just that one line being wrong.
 */
describe("staleness list", () => {
  const policy = read("steering/verification-policy.md");
  const section = policy.slice(policy.indexOf("### 8.3"), policy.indexOf("## 9."));

  it("exists in the verification policy", () => {
    expect(section).toBeTruthy();
    expect(section).toContain("會過期的斷言清單");
  });

  it("records a check date", () => {
    expect(section).toMatch(/查核日期為 \d{4}-\d{2}-\d{2}/);
  });

  const rows = section
    .split("\n")
    .filter((line) => line.startsWith("| ") && !line.includes("---") && !line.includes("| 斷言 |"));

  it("lists a substantial number of tracked assertions", () => {
    expect(rows.length).toBeGreaterThanOrEqual(12);
  });

  it("gives every row a location, a confidence level and a verification path", () => {
    for (const row of rows) {
      const cells = row.split("|").map((c) => c.trim()).filter(Boolean);
      expect(cells.length, `malformed row: ${row}`).toBe(4);
      const [assertion, location, confidence, method] = cells as [string, string, string, string];
      expect(assertion, "empty assertion").toBeTruthy();
      expect(location, `${assertion} has no location`).toBeTruthy();
      expect(confidence, `${assertion} confidence`).toMatch(/HIGH|MEDIUM|UNVERIFIED/);
      expect(method, `${assertion} has no verification path`).toBeTruthy();
    }
  });

  it("points every location at a document that is part of this Power", () => {
    for (const row of rows) {
      const location = row.split("|").map((c) => c.trim()).filter(Boolean)[1]!;
      expect(location).toMatch(/POWER\.md|\.md`|§/);
    }
  });

  it("tracks each externally versioned tool the Power makes claims about", () => {
    // These are the claims most likely to expire, because they describe software
    // that releases on its own schedule.
    for (const subject of ["Yarn Spinner", "Ren'Py", "Ink", "Twine", "articy"]) {
      expect(section, `${subject} not tracked`).toContain(subject);
    }
  });

  it("tracks the regulatory and standards claims", () => {
    for (const subject of ["European Accessibility Act", "IARC", "CLDR"]) {
      expect(section, `${subject} not tracked`).toContain(subject);
    }
  });

  it("splits confidence where the law is dated but the scope is not", () => {
    // The EAA dates are verifiable from the directive; whether a game falls in
    // scope depends on national transposition and is not something this Power can
    // settle. Recording that as a single confidence level would overstate it.
    const eaaRow = rows.find((r) => r.includes("European Accessibility Act"))!;
    expect(eaaRow).toContain("HIGH");
    expect(eaaRow).toContain("UNVERIFIED");
  });

  it("states the maintenance rule that keeps the list complete", () => {
    expect(section).toMatch(/新增任何依賴外部現況的斷言時，同時在此表加一列/);
  });

  it("defines the source authority order alongside it", () => {
    const authority = policy.slice(policy.indexOf("### 8.1"), policy.indexOf("### 8.2"));
    expect(authority).toContain("實際執行結果");
    expect(authority).toContain("官方文件");
    // Community sources ranked last, explicitly.
    expect(authority).toMatch(/社群資料.*最低/s);
  });
});

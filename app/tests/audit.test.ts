import { describe, expect, it } from "vitest";
import { generateAudit } from "../lib/audit";

describe("audit engine", () => {
  it("recommends downgrade for small ChatGPT teams", () => {
    const result = generateAudit([
      {
        tool: "ChatGPT",
        plan: "Team",
        monthlySpend: 100,
        seats: 2,
        teamSize: 2,
        useCase: "coding",
      },
    ]);

    expect(result.totalMonthlySavings).toBeGreaterThan(0);
  });
});
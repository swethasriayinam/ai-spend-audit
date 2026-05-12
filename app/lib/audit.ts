import {
  AuditInput,
  AuditResult,
  Recommendation,
} from "./types";

export function generateAudit(
  tools: AuditInput[]
): AuditResult {
  const recommendations: Recommendation[] = [];

  let totalMonthlySavings = 0;

  tools.forEach((tool) => {
    if (
      tool.tool === "ChatGPT" &&
      tool.plan === "Team" &&
      tool.teamSize <= 2
    ) {
      recommendations.push({
        recommendation:
          "Switch to ChatGPT Plus",
        currentSpend: tool.monthlySpend,
        savings: 40,
        reason:
          "Small teams usually do not need Team workspace features.",
      });

      totalMonthlySavings += 40;
    } else if (
      tool.tool === "Cursor" &&
      tool.plan === "Pro"
    ) {
      recommendations.push({
        recommendation: "No changes needed",
        currentSpend: tool.monthlySpend,
        savings: 0,
        reason:
          "Your current setup already appears cost efficient.",
      });
    } else {
      recommendations.push({
        recommendation: "Review usage",
        currentSpend: tool.monthlySpend,
        savings: 10,
        reason:
          "Potential optimization opportunity detected.",
      });

      totalMonthlySavings += 10;
    }
  });

  return {
    totalMonthlySavings,
    totalAnnualSavings:
      totalMonthlySavings * 12,
    recommendations,
  };
}
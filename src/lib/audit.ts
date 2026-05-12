import { AuditInput, AuditResult, Recommendation } from "./types";

export function generateAudit(data: AuditInput[]): AuditResult {
  const recommendations: Recommendation[] = [];

  let totalMonthlySavings = 0;

  data.forEach((item) => {
    let savings = 0;
    let recommendation = "No changes needed";
    let reason = "Your current setup appears optimized.";

    if (item.tool === "ChatGPT" && item.plan === "Team" && item.seats <= 2) {
      savings = 20;
      recommendation = "Switch to ChatGPT Plus";
      reason =
        "Small teams often don't fully use collaboration/admin features.";
    }

    if (item.tool === "Claude" && item.plan === "Max") {
      savings = 50;
      recommendation = "Downgrade to Claude Pro";
      reason =
        "Claude Max may be excessive for lightweight writing workflows.";
    }

    if (
      item.tool === "GitHub Copilot" &&
      item.plan === "Enterprise" &&
      item.teamSize < 5
    ) {
      savings = 40;
      recommendation = "Switch to GitHub Copilot Business";
      reason =
        "Enterprise governance features may be unnecessary for small teams.";
    }

    totalMonthlySavings += savings;

    recommendations.push({
      currentSpend: item.monthlySpend,
      recommendation,
      savings,
      reason,
    });
  });

  return {
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
    credexRecommended: totalMonthlySavings > 500,
    recommendations,
  };
}
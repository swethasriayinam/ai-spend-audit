export type ToolName =
  | "Cursor"
  | "ChatGPT"
  | "Claude"
  | "GitHub Copilot"
  | "Gemini"
  | "OpenAI API"
  | "Anthropic API"
  | "Windsurf";

export interface AuditInput {
  tool: ToolName;
  plan: string;
  monthlySpend: number;
  seats: number;
  teamSize: number;
  useCase: string;
}

export interface Recommendation {
  currentSpend: number;
  recommendation: string;
  savings: number;
  reason: string;
}

export interface AuditResult {
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  credexRecommended: boolean;
  recommendations: Recommendation[];
}
import type { Recommendation } from "../lib/types";

interface ResultCardProps {
  rec: Recommendation;
}

export default function ResultCard({
  rec,
}: ResultCardProps) {
  return (
    <div className="border rounded-xl p-5 bg-gray-50">
      <h3 className="text-xl font-semibold mb-2">
        {rec.recommendation}
      </h3>

      <p className="text-gray-700">
        Current Spend: ${rec.currentSpend}
      </p>

      <p className="text-green-600 font-bold">
        Savings: ${rec.savings}/mo
      </p>

      <p className="text-sm text-gray-500 mt-2">
        {rec.reason}
      </p>
    </div>
  );
}
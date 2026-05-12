"use client";

import { useState } from "react";
import { generateAudit } from "../lib/audit";
import ResultCard from "./ResultCard";
import type {
  AuditInput,
  AuditResult,
} from "../lib/types";

const initialFormData: AuditInput = {
  tool: "ChatGPT",
  plan: "Team",
  monthlySpend: 100,
  seats: 2,
  teamSize: 2,
  useCase: "coding",
};

export default function AuditForm() {
  const [formData, setFormData] =
    useState<AuditInput>(initialFormData);

  const [results, setResults] =
    useState<AuditResult | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    const updatedData: AuditInput = {
      ...formData,
      [name]:
        name === "monthlySpend" ||
        name === "seats" ||
        name === "teamSize"
          ? Number(value)
          : value,
    } as AuditInput;

    setFormData(updatedData);
  };

  const handleSubmit = () => {
    const audit = generateAudit([formData]);
    setResults(audit);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6 space-y-4">
      <select
        name="tool"
        value={formData.tool}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded text-black placeholder:text-gray-500 bg-white"
      >
        <option value="ChatGPT">ChatGPT</option>
        <option value="Claude">Claude</option>
        <option value="Cursor">Cursor</option>
        <option value="GitHub Copilot">
          GitHub Copilot
        </option>
      </select>

      <input
        type="text"
        name="plan"
        placeholder="Plan"
        value={formData.plan}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded text-black placeholder:text-gray-500 bg-white"
      />

      <input
        type="number"
        name="monthlySpend"
        placeholder="Monthly Spend"
        value={formData.monthlySpend}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded text-black placeholder:text-gray-500 bg-white"
      />

      <input
        type="number"
        name="seats"
        placeholder="Seats"
        value={formData.seats}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded text-black placeholder:text-gray-500 bg-white"
      />

      <input
        type="number"
        name="teamSize"
        placeholder="Team Size"
        value={formData.teamSize}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded text-black placeholder:text-gray-500 bg-white"
      />

      <button
        onClick={handleSubmit}
        className="bg-black text-white px-6 py-3 rounded w-full"
      >
        Generate Audit
      </button>

      {results && (
        <div className="space-y-4 pt-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Save $
              {results.totalMonthlySavings}/mo
            </h2>

            <p className="text-gray-500 mt-2">
              Annual Savings: $
              {results.totalAnnualSavings}
            </p>
          </div>

          {results.recommendations.map(
            (rec, idx) => (
              <ResultCard
                key={idx}
                rec={rec}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
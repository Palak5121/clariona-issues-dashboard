"use client";

import type { IssueFilters } from "@/types/issue";
import {
  GROUND_TRUTH_OPTIONS,
  SENTIMENT_OPTIONS,
  SORT_OPTIONS,
} from "@/lib/issues";

interface IssueFiltersBarProps {
  filters: IssueFilters;
  resultCount: number;
  totalCount: number;
  onChange: (updates: Partial<IssueFilters>) => void;
  onReset: () => void;
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function IssueFiltersBar({
  filters,
  resultCount,
  totalCount,
  onChange,
  onReset,
}: IssueFiltersBarProps) {
  const hasActiveFilters =
    filters.sentiment !== "all" ||
    filters.groundTruth !== "all" ||
    filters.search.trim() !== "" ||
    filters.sortBy !== "priority" ||
    filters.sortDir !== "desc";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Filters & sort</h2>
          <p className="text-xs text-slate-500">
            Showing {resultCount} of {totalCount} issues
          </p>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            Reset all
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <label className="flex flex-col gap-1 text-sm sm:col-span-2 lg:col-span-2 xl:col-span-2">
          <span className="font-medium text-slate-600">Search</span>
          <input
            type="search"
            placeholder="Title or ID (e.g. ISS-1042)"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </label>

        <SelectField
          label="Sentiment"
          value={filters.sentiment}
          onChange={(value) =>
            onChange({
              sentiment: value as IssueFilters["sentiment"],
            })
          }
          options={SENTIMENT_OPTIONS.map((s) => ({
            value: s,
            label: s === "all" ? "All sentiments" : s,
          }))}
        />

        <SelectField
          label="Ground truth"
          value={filters.groundTruth}
          onChange={(value) =>
            onChange({
              groundTruth: value as IssueFilters["groundTruth"],
            })
          }
          options={GROUND_TRUTH_OPTIONS.map((g) => ({
            value: g,
            label: g === "all" ? "All statuses" : g,
          }))}
        />

        <SelectField
          label="Sort by"
          value={filters.sortBy}
          onChange={(value) =>
            onChange({ sortBy: value as IssueFilters["sortBy"] })
          }
          options={SORT_OPTIONS}
        />

        <SelectField
          label="Direction"
          value={filters.sortDir}
          onChange={(value) =>
            onChange({ sortDir: value as IssueFilters["sortDir"] })
          }
          options={[
            { value: "desc", label: "High → Low" },
            { value: "asc", label: "Low → High" },
          ]}
        />
      </div>
    </section>
  );
}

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

export function IssueFiltersBar({
  filters,
  resultCount,
  totalCount,
  onChange,
  onReset,
}: IssueFiltersBarProps) {
  const isFiltered =
    filters.sentiment !== "all" ||
    filters.groundTruth !== "all" ||
    filters.search.trim() !== "";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{resultCount}</span> of{" "}
          {totalCount} issues
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="text-sm text-indigo-600 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block text-slate-600">Search</span>
          <input
            type="search"
            placeholder="Title or ID…"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </label>

        <FilterSelect
          label="Sentiment"
          value={filters.sentiment}
          options={SENTIMENT_OPTIONS.map((v) => ({
            value: v,
            label: v === "all" ? "All" : v,
          }))}
          onChange={(v) =>
            onChange({ sentiment: v as IssueFilters["sentiment"] })
          }
        />

        <FilterSelect
          label="Ground truth"
          value={filters.groundTruth}
          options={GROUND_TRUTH_OPTIONS.map((v) => ({
            value: v,
            label: v === "all" ? "All" : v,
          }))}
          onChange={(v) =>
            onChange({ groundTruth: v as IssueFilters["groundTruth"] })
          }
        />

        <FilterSelect
          label="Sort by"
          value={filters.sortBy}
          options={SORT_OPTIONS}
          onChange={(v) => onChange({ sortBy: v as IssueFilters["sortBy"] })}
        />

        <FilterSelect
          label="Order"
          value={filters.sortDir}
          options={[
            { value: "desc", label: "High → low" },
            { value: "asc", label: "Low → high" },
          ]}
          onChange={(v) => onChange({ sortDir: v as IssueFilters["sortDir"] })}
        />
      </div>
    </section>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm">
      <span className="mb-1 block text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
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

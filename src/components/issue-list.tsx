"use client";

import type { Issue } from "@/types/issue";
import { formatNumber } from "@/lib/issues";
import {
  GroundTruthBadge,
  PriorityBadge,
  SentimentBadge,
} from "@/components/badges";

interface IssueListProps {
  issues: Issue[];
  selectedId: string | null;
  onSelect: (issue: Issue) => void;
}

export function IssueList({ issues, selectedId, onSelect }: IssueListProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-slate-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-6 w-6"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-slate-900">No issues found</h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Try adjusting your filters or search query to see matching issues.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {["Issue", "Priority", "Sentiment", "Velocity", "Mentions", "Ground truth"].map(
                (header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {issues.map((issue) => {
              const isSelected = issue.id === selectedId;
              return (
                <tr
                  key={issue.id}
                  onClick={() => onSelect(issue)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(issue);
                    }
                  }}
                  tabIndex={0}
                  className={`cursor-pointer transition-colors hover:bg-indigo-50/60 focus:bg-indigo-50/60 focus:outline-none ${
                    isSelected ? "bg-indigo-50 ring-1 ring-inset ring-indigo-200" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{issue.title}</p>
                    <p className="text-xs text-slate-500">{issue.id}</p>
                  </td>
                  <td className="px-4 py-3">
                    <PriorityBadge priority={issue.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <SentimentBadge sentiment={issue.sentiment} />
                  </td>
                  <td className="px-4 py-3 font-mono text-sm text-slate-700">
                    {formatNumber(issue.velocity)}
                  </td>
                  <td className="px-4 py-3 font-mono text-sm text-slate-700">
                    {formatNumber(issue.mentions)}
                  </td>
                  <td className="px-4 py-3">
                    <GroundTruthBadge status={issue.groundTruthMatch} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {issues.map((issue) => {
          const isSelected = issue.id === selectedId;
          return (
            <button
              key={issue.id}
              type="button"
              onClick={() => onSelect(issue)}
              className={`rounded-xl border bg-white p-4 text-left shadow-sm transition-colors ${
                isSelected
                  ? "border-indigo-300 ring-2 ring-indigo-200"
                  : "border-slate-200 hover:border-indigo-200"
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <PriorityBadge priority={issue.priority} />
                <SentimentBadge sentiment={issue.sentiment} />
                <GroundTruthBadge status={issue.groundTruthMatch} />
              </div>
              <p className="font-medium text-slate-900">{issue.title}</p>
              <p className="mt-1 text-xs text-slate-500">{issue.id}</p>
              <div className="mt-3 flex gap-4 text-sm text-slate-600">
                <span>
                  <span className="text-slate-400">Velocity </span>
                  <span className="font-mono font-medium">
                    {formatNumber(issue.velocity)}
                  </span>
                </span>
                <span>
                  <span className="text-slate-400">Mentions </span>
                  <span className="font-mono font-medium">
                    {formatNumber(issue.mentions)}
                  </span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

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
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <p className="font-medium text-slate-800">No matching issues</p>
        <p className="mt-1 text-sm text-slate-500">
          Try clearing a filter or changing your search.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* md+ → table */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Issue</th>
              <th className="px-4 py-3 font-semibold">Priority</th>
              <th className="px-4 py-3 font-semibold">Sentiment</th>
              <th className="px-4 py-3 font-semibold">Velocity</th>
              <th className="px-4 py-3 font-semibold">Mentions</th>
              <th className="px-4 py-3 font-semibold">Ground truth</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => {
              const selected = issue.id === selectedId;
              return (
                <tr
                  key={issue.id}
                  tabIndex={0}
                  onClick={() => onSelect(issue)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onSelect(issue);
                  }}
                  className={`cursor-pointer border-b border-slate-100 last:border-0 ${
                    selected
                      ? "bg-indigo-50"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{issue.title}</div>
                    <div className="text-xs text-slate-400">{issue.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <PriorityBadge priority={issue.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <SentimentBadge sentiment={issue.sentiment} />
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
                    {formatNumber(issue.velocity)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-700">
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

      {/* mobile → cards */}
      <ul className="flex flex-col gap-3 md:hidden">
        {issues.map((issue) => {
          const selected = issue.id === selectedId;
          return (
            <li key={issue.id}>
              <button
                type="button"
                onClick={() => onSelect(issue)}
                className={`w-full rounded-xl border p-4 text-left ${
                  selected
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <PriorityBadge priority={issue.priority} />
                  <SentimentBadge sentiment={issue.sentiment} />
                  <GroundTruthBadge status={issue.groundTruthMatch} />
                </div>
                <p className="font-medium text-slate-900">{issue.title}</p>
                <p className="mt-0.5 text-xs text-slate-400">{issue.id}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {formatNumber(issue.velocity)} velocity ·{" "}
                  {formatNumber(issue.mentions)} mentions
                </p>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

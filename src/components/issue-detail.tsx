"use client";

import type { Issue } from "@/types/issue";
import { formatDate, formatNumber } from "@/lib/issues";
import {
  GroundTruthBadge,
  PriorityBadge,
  SentimentBadge,
} from "@/components/badges";

interface IssueDetailPanelProps {
  issue: Issue | null;
  onClose: () => void;
}

export function IssueDetailPanel({ issue, onClose }: IssueDetailPanelProps) {
  if (!issue) {
    return (
      <aside className="hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 lg:flex lg:flex-col lg:items-center lg:justify-center lg:text-center">
        <p className="text-sm font-medium text-slate-600">Select an issue</p>
        <p className="mt-1 max-w-xs text-xs text-slate-400">
          Click a row in the list to view the circulating claim and full details.
        </p>
      </aside>
    );
  }

  const groundTruthPanelStyles: Record<Issue["groundTruthMatch"], string> = {
    Confirmed: "border-emerald-200 bg-emerald-50/80",
    Disputed: "border-amber-200 bg-amber-50/80",
    Unverified: "border-slate-200 bg-slate-50/80",
  };

  return (
    <>
      {/* Mobile overlay */}
      <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={onClose} />

      <aside className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-5 shadow-xl lg:static lg:z-auto lg:max-h-none lg:rounded-xl lg:shadow-sm">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
              {issue.id}
            </p>
            <h2 className="mt-1 text-lg font-semibold leading-snug text-slate-900">
              {issue.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden"
            aria-label="Close detail panel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <PriorityBadge priority={issue.priority} />
          <SentimentBadge sentiment={issue.sentiment} />
          <GroundTruthBadge status={issue.groundTruthMatch} size="md" />
        </div>

        <dl className="mb-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">Velocity</dt>
            <dd className="font-mono text-lg font-semibold text-slate-900">
              {formatNumber(issue.velocity)}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">Mentions</dt>
            <dd className="font-mono text-lg font-semibold text-slate-900">
              {formatNumber(issue.mentions)}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">Dominant emotion</dt>
            <dd className="font-medium text-slate-900">{issue.emotion}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-slate-500">First detected</dt>
            <dd className="font-medium text-slate-900">{formatDate(issue.createdAt)}</dd>
          </div>
        </dl>

        <section
          className={`rounded-xl border p-4 ${groundTruthPanelStyles[issue.groundTruthMatch]}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">Circulating claim</h3>
            <GroundTruthBadge status={issue.groundTruthMatch} />
          </div>
          <blockquote className="border-l-4 border-current/20 pl-3 text-sm leading-relaxed text-slate-700">
            &ldquo;{issue.circulatingClaim}&rdquo;
          </blockquote>
          <p className="mt-3 text-xs text-slate-500">
            Ground truth:{" "}
            <span className="font-medium text-slate-700">
              {issue.groundTruthMatch}
            </span>
            {issue.groundTruthMatch === "Confirmed" &&
              " — aligns with verified sources."}
            {issue.groundTruthMatch === "Disputed" &&
              " — contradicted or partially false."}
            {issue.groundTruthMatch === "Unverified" &&
              " — not yet confirmed or denied."}
          </p>
        </section>
      </aside>
    </>
  );
}

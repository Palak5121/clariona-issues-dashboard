"use client";

import type { Issue } from "@/types/issue";
import { formatDate, formatNumber } from "@/lib/issues";
import {
  GroundTruthBadge,
  PriorityBadge,
  SentimentBadge,
} from "@/components/badges";

const claimBoxStyles: Record<Issue["groundTruthMatch"], string> = {
  Confirmed: "border-emerald-200 bg-emerald-50",
  Disputed: "border-amber-200 bg-amber-50",
  Unverified: "border-slate-200 bg-slate-50",
};

const claimHelperText: Record<Issue["groundTruthMatch"], string> = {
  Confirmed: "Matches what we've verified internally.",
  Disputed: "Contradicted or only partially true.",
  Unverified: "Haven't confirmed or denied this yet.",
};

interface IssueDetailPanelProps {
  issue: Issue | null;
  onClose: () => void;
}

export function IssueDetailPanel({ issue, onClose }: IssueDetailPanelProps) {
  if (!issue) {
    return (
      <aside className="hidden rounded-xl border border-dashed border-slate-300 bg-white p-8 lg:flex lg:flex-col lg:items-center lg:justify-center lg:text-center">
        <p className="text-sm font-medium text-slate-700">Pick an issue</p>
        <p className="mt-1 text-xs text-slate-400">
          Click any row to see the circulating claim and full breakdown.
        </p>
      </aside>
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        onClick={onClose}
        aria-hidden
      />

      <aside className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-5 shadow-2xl lg:static lg:z-auto lg:max-h-none lg:rounded-xl lg:shadow-sm">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-indigo-600">{issue.id}</p>
            <h2 className="mt-1 text-lg font-semibold leading-snug text-slate-900">
              {issue.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            Close
          </button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <PriorityBadge priority={issue.priority} />
          <SentimentBadge sentiment={issue.sentiment} />
          <GroundTruthBadge status={issue.groundTruthMatch} size="md" />
        </div>

        <dl className="mb-5 grid grid-cols-2 gap-2.5 text-sm">
          <Stat label="Velocity" value={formatNumber(issue.velocity)} />
          <Stat label="Mentions" value={formatNumber(issue.mentions)} />
          <Stat label="Emotion" value={issue.emotion} />
          <Stat label="Detected" value={formatDate(issue.createdAt)} />
        </dl>

        <section
          className={`rounded-lg border p-4 ${claimBoxStyles[issue.groundTruthMatch]}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Circulating claim
            </h3>
            <GroundTruthBadge status={issue.groundTruthMatch} />
          </div>
          <p className="text-sm leading-relaxed text-slate-800">
            &ldquo;{issue.circulatingClaim}&rdquo;
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {claimHelperText[issue.groundTruthMatch]}
          </p>
        </section>
      </aside>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2.5">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-medium text-slate-900">{value}</dd>
    </div>
  );
}

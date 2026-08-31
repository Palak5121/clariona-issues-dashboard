import type { GroundTruthMatch, Priority, Sentiment } from "@/types/issue";

const priorityStyles: Record<Priority, string> = {
  Critical: "bg-red-100 text-red-800 ring-red-200",
  High: "bg-orange-100 text-orange-800 ring-orange-200",
  Medium: "bg-amber-100 text-amber-800 ring-amber-200",
  Low: "bg-slate-100 text-slate-700 ring-slate-200",
};

const sentimentStyles: Record<Sentiment, string> = {
  Positive: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  Negative: "bg-rose-100 text-rose-800 ring-rose-200",
  Neutral: "bg-slate-100 text-slate-600 ring-slate-200",
};

const groundTruthStyles: Record<GroundTruthMatch, string> = {
  Confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-300 border-emerald-200",
  Disputed: "bg-amber-50 text-amber-800 ring-amber-300 border-amber-200",
  Unverified: "bg-slate-50 text-slate-600 ring-slate-300 border-slate-200",
};

interface BadgeProps {
  label: string;
  className: string;
  size?: "sm" | "md";
}

function Badge({ label, className, size = "sm" }: BadgeProps) {
  const sizeClass = size === "md" ? "px-3 py-1 text-sm" : "px-2 py-0.5 text-xs";
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ring-1 ring-inset ${sizeClass} ${className}`}
    >
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <Badge label={priority} className={priorityStyles[priority]} />;
}

export function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
  return <Badge label={sentiment} className={sentimentStyles[sentiment]} />;
}

export function GroundTruthBadge({
  status,
  size = "sm",
}: {
  status: GroundTruthMatch;
  size?: "sm" | "md";
}) {
  return (
    <Badge
      label={status}
      size={size}
      className={groundTruthStyles[status]}
    />
  );
}

import mockIssues from "@/data/mock-issues.json";
import type {
  GroundTruthMatch,
  Issue,
  IssueFilters,
  Priority,
  Sentiment,
  SortField,
} from "@/types/issue";

export const PRIORITY_ORDER: Record<Priority, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

export function getIssues(): Issue[] {
  return mockIssues as Issue[];
}

export function filterAndSortIssues(
  issues: Issue[],
  filters: IssueFilters
): Issue[] {
  const searchLower = filters.search.trim().toLowerCase();

  const filtered = issues.filter((issue) => {
    if (filters.sentiment !== "all" && issue.sentiment !== filters.sentiment) {
      return false;
    }
    if (
      filters.groundTruth !== "all" &&
      issue.groundTruthMatch !== filters.groundTruth
    ) {
      return false;
    }
    if (searchLower) {
      const matchesTitle = issue.title.toLowerCase().includes(searchLower);
      const matchesId = issue.id.toLowerCase().includes(searchLower);
      if (!matchesTitle && !matchesId) return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => compareIssues(a, b, filters));
}

function compareIssues(a: Issue, b: Issue, filters: IssueFilters): number {
  const dir = filters.sortDir === "asc" ? 1 : -1;

  if (filters.sortBy === "priority") {
    const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (diff !== 0) return diff * dir;
    // tie-break: higher velocity first
    return b.velocity - a.velocity;
  }

  return (a.velocity - b.velocity) * dir;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export const SENTIMENT_OPTIONS: Array<Sentiment | "all"> = [
  "all",
  "Positive",
  "Negative",
  "Neutral",
];

export const GROUND_TRUTH_OPTIONS: Array<GroundTruthMatch | "all"> = [
  "all",
  "Confirmed",
  "Disputed",
  "Unverified",
];

export const SORT_OPTIONS: Array<{ value: SortField; label: string }> = [
  { value: "priority", label: "Priority" },
  { value: "velocity", label: "Velocity" },
];

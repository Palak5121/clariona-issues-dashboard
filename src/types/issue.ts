export type Priority = "Critical" | "High" | "Medium" | "Low";
export type Sentiment = "Positive" | "Negative" | "Neutral";
export type GroundTruthMatch = "Confirmed" | "Disputed" | "Unverified";

export interface Issue {
  id: string;
  title: string;
  priority: Priority;
  sentiment: Sentiment;
  velocity: number;
  mentions: number;
  emotion: string;
  circulatingClaim: string;
  groundTruthMatch: GroundTruthMatch;
  createdAt: string;
}

export type SortField = "priority" | "velocity";
export type SortDirection = "asc" | "desc";

export interface IssueFilters {
  sentiment: Sentiment | "all";
  groundTruth: GroundTruthMatch | "all";
  search: string;
  sortBy: SortField;
  sortDir: SortDirection;
}

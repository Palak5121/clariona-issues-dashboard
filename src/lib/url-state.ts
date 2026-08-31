import type { IssueFilters } from "@/types/issue";

export const DEFAULT_FILTERS: IssueFilters = {
  sentiment: "all",
  groundTruth: "all",
  search: "",
  sortBy: "priority",
  sortDir: "desc",
};

export function filtersFromSearchParams(
  params: URLSearchParams
): IssueFilters {
  const sentiment = params.get("sentiment");
  const groundTruth = params.get("groundTruth");
  const sortBy = params.get("sortBy");
  const sortDir = params.get("sortDir");

  return {
    sentiment:
      sentiment === "Positive" ||
      sentiment === "Negative" ||
      sentiment === "Neutral"
        ? sentiment
        : DEFAULT_FILTERS.sentiment,
    groundTruth:
      groundTruth === "Confirmed" ||
      groundTruth === "Disputed" ||
      groundTruth === "Unverified"
        ? groundTruth
        : DEFAULT_FILTERS.groundTruth,
    search: params.get("search") ?? DEFAULT_FILTERS.search,
    sortBy: sortBy === "velocity" ? "velocity" : DEFAULT_FILTERS.sortBy,
    sortDir: sortDir === "asc" ? "asc" : DEFAULT_FILTERS.sortDir,
  };
}

export function filtersToSearchParams(filters: IssueFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.sentiment !== "all") params.set("sentiment", filters.sentiment);
  if (filters.groundTruth !== "all")
    params.set("groundTruth", filters.groundTruth);
  if (filters.search.trim()) params.set("search", filters.search.trim());
  if (filters.sortBy !== DEFAULT_FILTERS.sortBy)
    params.set("sortBy", filters.sortBy);
  if (filters.sortDir !== DEFAULT_FILTERS.sortDir)
    params.set("sortDir", filters.sortDir);

  return params;
}

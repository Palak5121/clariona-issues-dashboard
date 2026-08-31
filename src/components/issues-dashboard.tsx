"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Issue, IssueFilters } from "@/types/issue";
import { filterAndSortIssues, getIssues } from "@/lib/issues";
import {
  DEFAULT_FILTERS,
  filtersFromSearchParams,
  filtersToSearchParams,
} from "@/lib/url-state";
import { IssueDetailPanel } from "@/components/issue-detail";
import { IssueFiltersBar } from "@/components/issue-filters";
import { IssueList } from "@/components/issue-list";
import { VelocityChart } from "@/components/velocity-chart";

export function IssuesDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allIssues = useMemo(() => getIssues(), []);

  const [filters, setFilters] = useState<IssueFilters>(() =>
    filtersFromSearchParams(searchParams)
  );
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);

  // No real API here — just mimics a brief load so the empty/loading requirement is visible
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, []);

  // Keep filters in sync if user hits back/forward
  useEffect(() => {
    setFilters(filtersFromSearchParams(searchParams));
  }, [searchParams]);

  const visibleIssues = useMemo(
    () => filterAndSortIssues(allIssues, filters),
    [allIssues, filters]
  );

  function updateFilters(partial: Partial<IssueFilters>) {
    const next = { ...filters, ...partial };
    setFilters(next);

    const qs = filtersToSearchParams(next).toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
    router.replace("/", { scroll: false });
  }

  function handleSelect(issue: Issue) {
    setSelectedIssue((current) =>
      current?.id === issue.id ? null : issue
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
        <p className="text-sm text-slate-500">Loading issues…</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <IssueFiltersBar
        filters={filters}
        resultCount={visibleIssues.length}
        totalCount={allIssues.length}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
        <div className="space-y-5">
          <IssueList
            issues={visibleIssues}
            selectedId={selectedIssue?.id ?? null}
            onSelect={handleSelect}
          />
          {visibleIssues.length > 0 && (
            <VelocityChart issues={visibleIssues} />
          )}
        </div>

        <IssueDetailPanel
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
        />
      </div>
    </div>
  );
}

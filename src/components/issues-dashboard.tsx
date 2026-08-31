"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setFilters(filtersFromSearchParams(searchParams));
  }, [searchParams]);

  const filteredIssues = useMemo(
    () => filterAndSortIssues(allIssues, filters),
    [allIssues, filters]
  );

  const syncUrl = useCallback(
    (next: IssueFilters) => {
      const params = filtersToSearchParams(next);
      const query = params.toString();
      router.replace(query ? `/?${query}` : "/", { scroll: false });
    },
    [router]
  );

  const updateFilters = useCallback(
    (updates: Partial<IssueFilters>) => {
      setFilters((prev) => {
        const next = { ...prev, ...updates };
        syncUrl(next);
        return next;
      });
    },
    [syncUrl]
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    syncUrl(DEFAULT_FILTERS);
  }, [syncUrl]);

  const handleSelect = useCallback((issue: Issue) => {
    setSelectedIssue((prev) => (prev?.id === issue.id ? null : issue));
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
        <p className="text-sm text-slate-500">Loading issues…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <IssueFiltersBar
        filters={filters}
        resultCount={filteredIssues.length}
        totalCount={allIssues.length}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <IssueList
            issues={filteredIssues}
            selectedId={selectedIssue?.id ?? null}
            onSelect={handleSelect}
          />
          <VelocityChart issues={filteredIssues} />
        </div>

        <IssueDetailPanel
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
        />
      </div>
    </div>
  );
}

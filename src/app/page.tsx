import { Suspense } from "react";
import { IssuesDashboard } from "@/components/issues-dashboard";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Clariona
            </p>
            <h1 className="text-xl font-bold text-slate-900">Issues</h1>
          </div>
          <span className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-500">
            mock data
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm text-slate-500">
              Loading…
            </div>
          }
        >
          <IssuesDashboard />
        </Suspense>
      </main>
    </div>
  );
}

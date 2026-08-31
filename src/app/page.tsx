import { Suspense } from "react";
import { IssuesDashboard } from "@/components/issues-dashboard";

function DashboardFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Clariona
            </p>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Issues Dashboard
            </h1>
          </div>
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 sm:inline">
            Mock data · No backend
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Suspense fallback={<DashboardFallback />}>
          <IssuesDashboard />
        </Suspense>
      </main>
    </div>
  );
}

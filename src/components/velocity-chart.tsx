"use client";

import type { Issue } from "@/types/issue";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function VelocityChart({ issues }: { issues: Issue[] }) {
  const data = issues.slice(0, 8).map((issue) => ({
    id: issue.id.replace("ISS-", ""),
    velocity: issue.velocity,
    title: issue.title,
  }));

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-slate-800">Velocity snapshot</h2>
      <p className="mb-3 text-xs text-slate-500">
        Spread rate for current filter results
      </p>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -20, right: 8 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="id" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip
              formatter={(val: number) => [val.toLocaleString(), "Velocity"]}
              labelFormatter={(_, items) =>
                (items?.[0]?.payload as { title?: string })?.title ?? ""
              }
            />
            <Bar dataKey="velocity" fill="#4f46e5" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

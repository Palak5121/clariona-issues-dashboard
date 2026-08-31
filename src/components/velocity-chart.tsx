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

interface VelocityChartProps {
  issues: Issue[];
}

export function VelocityChart({ issues }: VelocityChartProps) {
  if (issues.length === 0) return null;

  const data = issues.slice(0, 8).map((issue) => ({
    name: issue.id.replace("ISS-", ""),
    velocity: issue.velocity,
    mentions: issue.mentions,
    fullTitle: issue.title,
  }));

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-1 text-sm font-semibold text-slate-900">
        Velocity comparison
      </h2>
      <p className="mb-4 text-xs text-slate-500">
        Spread rate across filtered issues (top {data.length})
      </p>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
              formatter={(value: number) => [value.toLocaleString(), "Velocity"]}
              labelFormatter={(_, payload) => {
                const item = payload?.[0]?.payload as { fullTitle?: string } | undefined;
                return item?.fullTitle ?? "";
              }}
            />
            <Bar dataKey="velocity" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

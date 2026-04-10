"use client";

import { useGetModules } from "@workspace/api-client-react";
import { Layers, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
  intermediate: "bg-blue-500/10 text-blue-400 border border-blue-500/25",
  advanced: "bg-red-500/10 text-red-400 border border-red-500/25",
};

export default function ModulesPage() {
  const { data, isLoading } = useGetModules();

  if (isLoading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-8 bg-card rounded w-40" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-40 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  const modules = data ?? [];
  const chartData = modules.map(m => ({
    name: m.name.split(" - ")[0].replace("Data Structures", "DS"),
    passRate: m.passRate,
    failRate: m.failRate,
  }));

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-purple-400/10 flex items-center justify-center border border-purple-400/20">
          <Layers className="h-4 w-4 text-purple-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Module Analytics</h1>
          <p className="text-sm text-muted-foreground">{modules.length} modules across the curriculum</p>
        </div>
      </div>

      <div className="bg-card border border-card-border rounded-lg p-4">
        <h2 className="text-sm font-semibold text-foreground mb-4">Pass vs Fail Rate by Module</h2>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 14%)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} domain={[0, 100]} unit="%" />
              <Tooltip
                contentStyle={{ background: "hsl(222 25% 9%)", border: "1px solid hsl(215 18% 14%)", borderRadius: 6, fontSize: 11 }}
                labelStyle={{ color: "hsl(210 20% 96%)" }}
              />
              <Bar dataKey="passRate" name="Pass Rate %" radius={[3, 3, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={index} fill={modules[index]?.hasSystemicIssue ? "hsl(0 72% 55%)" : "hsl(168 76% 42%)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">Red bars indicate modules with systemic issues</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map(module => (
          <div
            key={module.id}
            className={`bg-card border rounded-lg p-4 transition-colors hover:border-border ${module.hasSystemicIssue ? "border-red-500/30" : "border-card-border"}`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-foreground">{module.name}</h3>
                  {module.hasSystemicIssue && (
                    <AlertTriangle className="h-3.5 w-3.5 text-red-400 flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wide ${difficultyColors[module.difficulty]}`}>
                    {module.difficulty}
                  </span>
                  <span className="text-xs text-muted-foreground">{module.topic}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {module.weekOverWeekChange > 0 ? (
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-400" />
                )}
                <span className={`text-xs font-bold ${module.weekOverWeekChange > 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {module.weekOverWeekChange > 0 ? "+" : ""}{module.weekOverWeekChange}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label: "Pass Rate", value: `${module.passRate}%`, color: module.passRate >= 70 ? "text-emerald-400" : module.passRate >= 50 ? "text-yellow-400" : "text-red-400" },
                { label: "Fail Rate", value: `${module.failRate}%`, color: module.failRate >= 40 ? "text-red-400" : "text-muted-foreground" },
                { label: "Avg Retries", value: module.avgRetries.toFixed(1), color: module.avgRetries > 2.5 ? "text-orange-400" : "text-muted-foreground" },
                { label: "Stuck", value: module.stuckLearnerCount, color: module.stuckLearnerCount > 10 ? "text-red-400" : "text-muted-foreground" },
              ].map(({ label, value, color }) => (
                <div key={label} className="text-center">
                  <div className={`text-base font-bold ${color}`}>{value}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>

            <div className="w-full bg-muted rounded-full h-1.5 mb-3">
              <div
                className={`h-1.5 rounded-full transition-all ${module.passRate >= 70 ? "bg-emerald-400" : module.passRate >= 50 ? "bg-yellow-400" : "bg-red-400"}`}
                style={{ width: `${module.passRate}%` }}
              />
            </div>

            {module.errorPatterns.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5">Error Patterns</p>
                <div className="flex flex-wrap gap-1">
                  {module.errorPatterns.map((p, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-red-500/5 border border-red-500/20 text-red-300 rounded text-[10px]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

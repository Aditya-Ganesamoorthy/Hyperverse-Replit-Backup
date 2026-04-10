"use client";

import { useState } from "react";
import { useGetCohorts, useGetCohortEngagement, getGetCohortEngagementQueryKey } from "@workspace/api-client-react";
import { Users, TrendingDown, TrendingUp, AlertCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const statusStyles: Record<string, string> = {
  on_track: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
  at_risk: "bg-orange-500/10 text-orange-400 border border-orange-500/25",
  critical: "bg-red-500/10 text-red-400 border border-red-500/25",
};

function CohortEngagementChart({ cohortId, cohortName }: { cohortId: number; cohortName: string }) {
  const { data, isLoading } = useGetCohortEngagement(cohortId, {
    query: { enabled: !!cohortId, queryKey: getGetCohortEngagementQueryKey(cohortId) },
  });

  if (isLoading) return <div className="h-32 animate-pulse bg-background rounded" />;
  if (!data) return null;

  return (
    <div className="mt-4">
      <p className="text-xs text-muted-foreground mb-2">Engagement Trend — {cohortName}</p>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.weeks} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 14%)" />
            <XAxis dataKey="week" tick={{ fontSize: 9, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: "hsl(222 25% 9%)", border: "1px solid hsl(215 18% 14%)", borderRadius: 6, fontSize: 11 }}
              labelStyle={{ color: "hsl(210 20% 96%)" }}
              itemStyle={{ color: "hsl(168 76% 42%)" }}
            />
            <Line type="monotone" dataKey="engagementScore" stroke="hsl(168 76% 42%)" strokeWidth={2} dot={{ fill: "hsl(168 76% 42%)", r: 2 }} name="Engagement Score" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function CohortsPage() {
  const { data, isLoading } = useGetCohorts();
  const [selectedCohort, setSelectedCohort] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-8 bg-card rounded w-40" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-48 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  const cohorts = data ?? [];

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-orange-400/10 flex items-center justify-center border border-orange-400/20">
          <Users className="h-4 w-4 text-orange-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Cohort Overview</h1>
          <p className="text-sm text-muted-foreground">{cohorts.length} active cohorts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cohorts.map(cohort => (
          <div
            key={cohort.id}
            className={`bg-card border rounded-lg p-4 cursor-pointer transition-all hover:border-border ${cohort.status === "critical" ? "border-red-500/30" : cohort.status === "at_risk" ? "border-orange-500/25" : "border-card-border"} ${selectedCohort === cohort.id ? "border-primary/40" : ""}`}
            onClick={() => setSelectedCohort(selectedCohort === cohort.id ? null : cohort.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-foreground">{cohort.name}</h3>
                  {cohort.status === "critical" && <AlertCircle className="h-3.5 w-3.5 text-red-400" />}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wide ${statusStyles[cohort.status]}`}>
                    {cohort.status.replace("_", " ")}
                  </span>
                  <span className="text-xs text-muted-foreground">{cohort.learnerCount} learners</span>
                </div>
              </div>
              <div className="text-right">
                <div className={`flex items-center gap-1 ${cohort.weekOverWeekEngagement < 0 ? "text-red-400" : "text-emerald-400"}`}>
                  {cohort.weekOverWeekEngagement < 0 ? <TrendingDown className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
                  <span className="text-sm font-bold">
                    {cohort.weekOverWeekEngagement > 0 ? "+" : ""}{cohort.weekOverWeekEngagement}%
                  </span>
                </div>
                <div className="text-[10px] text-muted-foreground">WoW engagement</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { label: "Avg Score", value: `${cohort.avgScore.toFixed(0)}%`, color: cohort.avgScore >= 70 ? "text-emerald-400" : cohort.avgScore >= 55 ? "text-yellow-400" : "text-red-400" },
                { label: "Completion", value: `${cohort.avgCompletionRate.toFixed(0)}%`, color: cohort.avgCompletionRate >= 70 ? "text-emerald-400" : "text-yellow-400" },
                { label: "Engagement", value: `${cohort.engagementScore}`, color: cohort.engagementScore >= 75 ? "text-primary" : "text-orange-400" },
                { label: "At Risk", value: cohort.atRiskCount, color: cohort.atRiskCount > 10 ? "text-red-400" : "text-muted-foreground" },
              ].map(({ label, value, color }) => (
                <div key={label} className="text-center">
                  <div className={`text-base font-bold ${color}`}>{value}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                  <span>Completion</span>
                  <span>{cohort.avgCompletionRate.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1">
                  <div
                    className={`h-1 rounded-full ${cohort.avgCompletionRate >= 70 ? "bg-emerald-400" : cohort.avgCompletionRate >= 50 ? "bg-yellow-400" : "bg-red-400"}`}
                    style={{ width: `${cohort.avgCompletionRate}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                  <span>Engagement</span>
                  <span>{cohort.engagementScore}/100</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1">
                  <div
                    className="h-1 rounded-full bg-primary"
                    style={{ width: `${cohort.engagementScore}%` }}
                  />
                </div>
              </div>
            </div>

            {selectedCohort === cohort.id && (
              <CohortEngagementChart cohortId={cohort.id} cohortName={cohort.name} />
            )}

            {selectedCohort !== cohort.id && (
              <p className="text-[11px] text-muted-foreground mt-3 text-center">Click to view engagement trend</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useGetCreatorInsights, useGetActions, useCompleteAction } from "@workspace/api-client-react";
import { BookOpen, AlertTriangle, TrendingDown, Layers, CheckSquare } from "lucide-react";
import PriorityBadge from "../components/PriorityBadge";
import StatCard from "../components/StatCard";

const typeLabels: Record<string, string> = {
  high_fail_rate: "High Fail Rate",
  error_pattern: "Error Pattern",
  prerequisite_gap: "Prerequisite Gap",
  low_engagement_module: "Low Engagement",
};

export default function CreatorView() {
  const { data, isLoading } = useGetCreatorInsights();
  const { data: actions } = useGetActions();
  const completeAction = useCompleteAction();

  const creatorActions = actions?.filter(a => a.persona === "creator" && !a.completed) ?? [];

  const handleComplete = (id: number) => {
    completeAction.mutate({ id });
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-8 bg-card rounded w-52" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-purple-400/10 flex items-center justify-center border border-purple-400/20">
          <BookOpen className="h-4 w-4 text-purple-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Creator Intelligence</h1>
          <p className="text-sm text-muted-foreground">Module-level analytics and systemic issue detection</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Modules with Issues" value={data.stats.modulesWithIssues} icon={AlertTriangle} iconColor="text-orange-400" />
        <StatCard label="Avg Pass Rate" value={`${data.stats.avgPassRate}%`} icon={CheckSquare} iconColor="text-emerald-400" />
        <StatCard label="High-Retry Modules" value={data.stats.highRetryModules} icon={TrendingDown} iconColor="text-red-400" />
        <StatCard label="Systemic Issues" value={data.stats.systemic} icon={Layers} iconColor="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Module Insights</h2>
          {data.insights.map(insight => (
            <div
              key={insight.id}
              className={`bg-card border rounded-lg p-4 transition-all hover:border-border ${insight.priority === "critical" ? "border-red-500/30" : insight.priority === "high" ? "border-orange-500/25" : "border-card-border"}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <PriorityBadge priority={insight.priority} />
                  <span className="px-2 py-0.5 rounded text-[10px] border border-purple-400/20 text-purple-400 bg-purple-400/5 uppercase tracking-wide">
                    {typeLabels[insight.type] ?? insight.type}
                  </span>
                  {insight.isSystemic && (
                    <span className="px-2 py-0.5 rounded text-[10px] border border-red-400/30 text-red-400 bg-red-400/5 uppercase tracking-wide">
                      Systemic
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">{insight.affectedPercentage.toFixed(0)}% affected</span>
              </div>

              <p className="font-semibold text-foreground text-sm mb-1">{insight.moduleName}</p>
              <p className="text-sm text-foreground mb-1">{insight.message}</p>
              <p className="text-xs text-muted-foreground mb-3">{insight.details}</p>

              <div className="flex items-center gap-4 mb-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">{insight.affectedLearnerCount}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">Learners Affected</div>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <div className="text-lg font-bold text-foreground">{insight.affectedPercentage.toFixed(0)}%</div>
                  <div className="text-[10px] text-muted-foreground uppercase">Fail/Drop Rate</div>
                </div>
              </div>

              {insight.errorPatterns.length > 0 && (
                <div className="mb-3">
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5">Error Patterns Detected</p>
                  <div className="flex flex-wrap gap-1.5">
                    {insight.errorPatterns.map((p, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-red-500/5 border border-red-500/20 text-red-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Suggested Actions</p>
                {insight.suggestedActions.map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-foreground">
                    <span className="h-1 w-1 rounded-full bg-purple-400 flex-shrink-0" />
                    {action}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Content Actions</h2>
          {creatorActions.length === 0 && (
            <div className="bg-card border border-card-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">No pending actions</p>
            </div>
          )}
          {creatorActions.map(action => (
            <div key={action.id} className="bg-card border border-card-border rounded-lg p-3">
              <div className="flex items-start justify-between gap-2 mb-1">
                <PriorityBadge priority={action.priority} />
                <span className="text-[10px] text-muted-foreground">{new Date(action.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm font-medium text-foreground mt-2 mb-1">{action.title}</p>
              <p className="text-xs text-muted-foreground mb-3">{action.description}</p>
              <button
                onClick={() => handleComplete(action.id)}
                className="w-full text-xs bg-purple-500/10 border border-purple-500/25 text-purple-400 rounded px-3 py-1.5 hover:bg-purple-500/20 transition-colors font-medium"
              >
                Mark Complete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

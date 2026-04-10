"use client";

import { useGetOperatorInsights, useGetActions, useCompleteAction } from "@workspace/api-client-react";
import { BarChart3, TrendingDown, AlertCircle, Users, Zap } from "lucide-react";
import PriorityBadge from "../components/PriorityBadge";
import StatCard from "../components/StatCard";

const typeLabels: Record<string, string> = {
  engagement_drop: "Engagement Drop",
  completion_lag: "Completion Lag",
  cohort_at_risk: "Cohort At Risk",
  high_attrition: "High Attrition",
};

const typeColors: Record<string, string> = {
  engagement_drop: "text-yellow-400 bg-yellow-400/5 border-yellow-400/25",
  completion_lag: "text-orange-400 bg-orange-400/5 border-orange-400/25",
  cohort_at_risk: "text-red-400 bg-red-400/5 border-red-400/25",
  high_attrition: "text-red-500 bg-red-500/5 border-red-500/25",
};

export default function OperatorView() {
  const { data, isLoading } = useGetOperatorInsights();
  const { data: actions } = useGetActions();
  const completeAction = useCompleteAction();

  const operatorActions = actions?.filter(a => a.persona === "operator" && !a.completed) ?? [];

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
        <div className="h-8 w-8 rounded-lg bg-orange-400/10 flex items-center justify-center border border-orange-400/20">
          <BarChart3 className="h-4 w-4 text-orange-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Operator Intelligence</h1>
          <p className="text-sm text-muted-foreground">Cohort-level engagement and intervention management</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Cohorts" value={data.stats.totalCohorts} icon={Users} iconColor="text-orange-400" />
        <StatCard label="At-Risk Cohorts" value={data.stats.atRiskCohorts} icon={AlertCircle} iconColor="text-red-400" />
        <StatCard label="Avg Engagement" value={`${data.stats.avgEngagement}%`} icon={Zap} iconColor="text-primary" />
        <StatCard label="Avg Completion" value={`${data.stats.avgCompletion}%`} icon={TrendingDown} iconColor="text-chart-5" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Cohort Insights</h2>
          {data.insights.map(insight => (
            <div
              key={insight.id}
              className={`bg-card border rounded-lg p-4 transition-all hover:border-border ${insight.priority === "critical" ? "border-red-500/30" : insight.priority === "high" ? "border-orange-500/25" : "border-card-border"}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <PriorityBadge priority={insight.priority} />
                  <span className={`px-2 py-0.5 rounded text-[10px] border uppercase tracking-wide ${typeColors[insight.type] ?? ""}`}>
                    {typeLabels[insight.type] ?? insight.type}
                  </span>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${insight.weekOverWeekChange < 0 ? "text-red-400" : "text-emerald-400"}`}>
                    {insight.weekOverWeekChange > 0 ? "+" : ""}{insight.weekOverWeekChange}%
                  </div>
                  <div className="text-[10px] text-muted-foreground">WoW change</div>
                </div>
              </div>

              <p className="font-semibold text-foreground text-sm mb-1">{insight.cohortName}</p>
              <p className="text-sm text-foreground mb-1">{insight.message}</p>
              <p className="text-xs text-muted-foreground mb-3">{insight.details}</p>

              <div className="flex items-center gap-4 mb-3">
                <div>
                  <div className="text-lg font-bold text-foreground">{insight.metricValue.toFixed(0)}{insight.metric === "engagement_score" || insight.metric === "completion_rate" ? "%" : ""}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{insight.metric.replace(/_/g, " ")}</div>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Recommended Interventions</p>
                {insight.suggestedActions.map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-foreground">
                    <span className="h-1 w-1 rounded-full bg-orange-400 flex-shrink-0" />
                    {action}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Intervention Queue</h2>
          {operatorActions.length === 0 && (
            <div className="bg-card border border-card-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">No pending actions</p>
            </div>
          )}
          {operatorActions.map(action => (
            <div key={action.id} className="bg-card border border-card-border rounded-lg p-3">
              <div className="flex items-start justify-between gap-2 mb-1">
                <PriorityBadge priority={action.priority} />
                <span className="text-[10px] text-muted-foreground">{new Date(action.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm font-medium text-foreground mt-2 mb-1">{action.title}</p>
              <p className="text-xs text-muted-foreground mb-3">{action.description}</p>
              <button
                onClick={() => handleComplete(action.id)}
                className="w-full text-xs bg-orange-500/10 border border-orange-500/25 text-orange-400 rounded px-3 py-1.5 hover:bg-orange-500/20 transition-colors font-medium"
              >
                Launch Intervention
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

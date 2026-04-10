"use client";

import { useGetMentorInsights, useGetActions, useCompleteAction } from "@workspace/api-client-react";
import { Users, AlertCircle, Clock, MessageSquare, BookOpen } from "lucide-react";
import PriorityBadge from "../components/PriorityBadge";
import StatCard from "../components/StatCard";

const typeLabels: Record<string, string> = {
  stuck_learner: "Stuck Learner",
  low_engagement: "Low Engagement",
  multiple_retries: "Multiple Retries",
  inactive: "Inactive",
};

const typeColors: Record<string, string> = {
  stuck_learner: "bg-red-500/10 text-red-400 border-red-500/25",
  low_engagement: "bg-yellow-500/10 text-yellow-400 border-yellow-500/25",
  multiple_retries: "bg-orange-500/10 text-orange-400 border-orange-500/25",
  inactive: "bg-gray-500/10 text-gray-400 border-gray-500/25",
};

export default function MentorView() {
  const { data, isLoading } = useGetMentorInsights();
  const { data: actions } = useGetActions();
  const completeAction = useCompleteAction();

  const mentorActions = actions?.filter(a => a.persona === "mentor" && !a.completed) ?? [];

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
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-28 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-blue-400/10 flex items-center justify-center border border-blue-400/20">
          <Users className="h-4 w-4 text-blue-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Mentor Intelligence</h1>
          <p className="text-sm text-muted-foreground">Prioritized learner interventions</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="At-Risk Learners" value={data.stats.totalAtRisk} icon={AlertCircle} iconColor="text-red-400" />
        <StatCard label="Stuck on Modules" value={data.stats.stuckOnModules} icon={BookOpen} iconColor="text-orange-400" />
        <StatCard label="Inactive Learners" value={data.stats.inactiveLearners} icon={Clock} iconColor="text-yellow-400" />
        <StatCard label="Pending Actions" value={mentorActions.length} icon={MessageSquare} iconColor="text-blue-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Prioritized Insights</h2>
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
                <span className="text-xs text-muted-foreground flex-shrink-0">{insight.cohortName}</span>
              </div>

              <p className="font-semibold text-foreground text-sm mb-1">{insight.learnerName}</p>
              <p className="text-sm text-foreground mb-1">{insight.message}</p>
              <p className="text-xs text-muted-foreground mb-3">{insight.details}</p>

              {insight.moduleAffected && (
                <div className="mb-3 text-xs text-purple-400 bg-purple-400/5 border border-purple-400/20 rounded px-2 py-1">
                  Module: {insight.moduleAffected}
                  {insight.retryCount ? ` — ${insight.retryCount} retries` : ""}
                </div>
              )}

              {insight.daysSinceActive != null && (
                <div className="mb-3 text-xs text-yellow-400 bg-yellow-400/5 border border-yellow-400/20 rounded px-2 py-1">
                  Inactive for {insight.daysSinceActive} days
                </div>
              )}

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Suggested Actions</p>
                {insight.suggestedActions.map((action, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary flex-shrink-0" />
                    {action}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Action Queue</h2>
          {mentorActions.length === 0 && (
            <div className="bg-card border border-card-border rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">No pending actions</p>
            </div>
          )}
          {mentorActions.map(action => (
            <div key={action.id} className="bg-card border border-card-border rounded-lg p-3">
              <div className="flex items-start justify-between gap-2 mb-1">
                <PriorityBadge priority={action.priority} />
                <span className="text-[10px] text-muted-foreground">{new Date(action.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm font-medium text-foreground mt-2 mb-1">{action.title}</p>
              <p className="text-xs text-muted-foreground mb-3">{action.description}</p>
              <button
                onClick={() => handleComplete(action.id)}
                className="w-full text-xs bg-blue-500/10 border border-blue-500/25 text-blue-400 rounded px-3 py-1.5 hover:bg-blue-500/20 transition-colors font-medium"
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

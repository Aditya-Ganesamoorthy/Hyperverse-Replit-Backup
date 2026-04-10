"use client";

import { useGetDashboardSummary } from "@workspace/api-client-react";
import {
  Users,
  BookOpen,
  BarChart3,
  AlertCircle,
  TrendingDown,
  CheckSquare,
  Zap,
  GraduationCap,
} from "lucide-react";
import StatCard from "../components/StatCard";
import PriorityBadge from "../components/PriorityBadge";

export default function Dashboard() {
  const { data, isLoading } = useGetDashboardSummary();

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-card rounded w-48" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-28 bg-card rounded-lg border border-card-border" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const personaColors: Record<string, string> = {
    Mentor: "bg-blue-400/10 text-blue-400 border border-blue-400/20",
    Creator: "bg-purple-400/10 text-purple-400 border border-purple-400/20",
    Operator: "bg-orange-400/10 text-orange-400 border border-orange-400/20",
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Platform Overview</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Real-time intelligence across all learning personas</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Learners"
          value={data.totalLearners}
          sub={`${data.atRiskLearners} at risk`}
          icon={GraduationCap}
          iconColor="text-blue-400"
        />
        <StatCard
          label="Cohorts"
          value={data.totalCohorts}
          sub={`${data.atRiskCohorts} at risk`}
          icon={Users}
          iconColor="text-orange-400"
        />
        <StatCard
          label="Modules"
          value={data.totalModules}
          sub={`${data.modulesWithIssues} with issues`}
          icon={BookOpen}
          iconColor="text-purple-400"
        />
        <StatCard
          label="Pending Actions"
          value={data.pendingActions}
          sub={`${data.criticalInsights} critical insights`}
          icon={CheckSquare}
          iconColor="text-emerald-400"
        />
        <StatCard
          label="Avg Engagement"
          value={`${data.avgEngagementScore}%`}
          icon={Zap}
          iconColor="text-primary"
          trend={data.weekOverWeekEngagement}
        />
        <StatCard
          label="Avg Completion"
          value={`${data.avgCompletionRate}%`}
          icon={BarChart3}
          iconColor="text-chart-5"
        />
        <StatCard
          label="At-Risk Learners"
          value={data.atRiskLearners}
          sub={`of ${data.totalLearners} total`}
          icon={AlertCircle}
          iconColor="text-red-400"
        />
        <StatCard
          label="WoW Engagement"
          value={`${data.weekOverWeekEngagement}%`}
          icon={TrendingDown}
          iconColor={data.weekOverWeekEngagement < 0 ? "text-red-400" : "text-emerald-400"}
        />
      </div>

      <div className="bg-card border border-card-border rounded-lg p-5">
        <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-red-400" />
          Top Priority Issues
        </h2>
        <div className="space-y-2">
          {data.topIssues.map((issue, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 bg-background/50 rounded-md border border-border/50 hover:border-border transition-colors"
            >
              <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wide font-medium flex-shrink-0 mt-0.5 ${personaColors[issue.persona] ?? ""}`}>
                {issue.persona}
              </span>
              <span className="text-sm text-foreground flex-1">{issue.message}</span>
              <PriorityBadge priority={issue.priority} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
          <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2">Mentor Focus</div>
          <div className="text-2xl font-bold text-foreground">{data.atRiskLearners}</div>
          <div className="text-sm text-muted-foreground">learners need intervention</div>
        </div>
        <div className="bg-purple-500/5 border border-purple-500/20 rounded-lg p-4">
          <div className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">Creator Focus</div>
          <div className="text-2xl font-bold text-foreground">{data.modulesWithIssues}</div>
          <div className="text-sm text-muted-foreground">modules with systemic issues</div>
        </div>
        <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-4">
          <div className="text-xs uppercase tracking-widest text-orange-400 font-semibold mb-2">Operator Focus</div>
          <div className="text-2xl font-bold text-foreground">{data.atRiskCohorts}</div>
          <div className="text-sm text-muted-foreground">cohorts require attention</div>
        </div>
      </div>
    </div>
  );
}

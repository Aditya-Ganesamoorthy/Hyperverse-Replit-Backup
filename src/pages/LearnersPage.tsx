"use client";

import { useState } from "react";
import { useGetLearners } from "@workspace/api-client-react";
import { Link } from "wouter";
import { GraduationCap, Search, Clock, Target, Zap } from "lucide-react";
import RiskBadge from "../components/RiskBadge";

export default function LearnersPage() {
  const { data, isLoading } = useGetLearners();
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("all");

  if (isLoading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-8 bg-card rounded w-40" />
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-14 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  const learners = data ?? [];
  const filtered = learners.filter(l => {
    const matchSearch = search === "" || l.name.toLowerCase().includes(search.toLowerCase()) || l.cohortName.toLowerCase().includes(search.toLowerCase());
    const matchRisk = riskFilter === "all" || l.riskLevel === riskFilter;
    return matchSearch && matchRisk;
  });

  const sortedLearners = [...filtered].sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return order[a.riskLevel as keyof typeof order] - order[b.riskLevel as keyof typeof order];
  });

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
          <GraduationCap className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Learner Directory</h1>
          <p className="text-sm text-muted-foreground">{learners.length} learners across {new Set(learners.map(l => l.cohortId)).size} cohorts</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search learners..."
            className="w-full pl-9 pr-4 py-2 bg-card border border-card-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
          />
        </div>
        <div className="flex gap-1">
          {["all", "critical", "high", "medium", "low"].map(r => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className={`px-3 py-1.5 rounded text-xs font-medium capitalize transition-colors ${riskFilter === r ? "bg-primary text-primary-foreground" : "bg-card border border-card-border text-muted-foreground hover:text-foreground"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-card-border rounded-lg overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-4 py-2 border-b border-card-border text-[11px] uppercase tracking-wide text-muted-foreground font-semibold">
          <div className="col-span-3">Learner</div>
          <div className="col-span-2">Cohort</div>
          <div className="col-span-1 text-center">Score</div>
          <div className="col-span-1 text-center">Complete</div>
          <div className="col-span-1 text-center">Retries</div>
          <div className="col-span-1 text-center">Hours</div>
          <div className="col-span-1">Last Active</div>
          <div className="col-span-1 text-center">Risk</div>
          <div className="col-span-1 text-right" />
        </div>
        {sortedLearners.length === 0 && (
          <div className="p-8 text-center text-muted-foreground text-sm">No learners match your filter</div>
        )}
        {sortedLearners.map(learner => {
          const daysSince = Math.floor((Date.now() - new Date(learner.lastActiveAt).getTime()) / 86400000);
          return (
            <div
              key={learner.id}
              className={`grid grid-cols-12 gap-3 items-center px-4 py-3 border-b border-card-border/50 hover:bg-accent/30 transition-colors last:border-0 ${learner.riskLevel === "critical" ? "bg-red-500/3" : ""}`}
            >
              <div className="col-span-3">
                <div className="font-medium text-sm text-foreground">{learner.name}</div>
                <div className="text-xs text-muted-foreground">{learner.email}</div>
              </div>
              <div className="col-span-2 text-xs text-muted-foreground truncate">{learner.cohortName.split(" - ")[0]}</div>
              <div className="col-span-1 text-center">
                <span className={`text-sm font-bold ${learner.overallScore >= 70 ? "text-emerald-400" : learner.overallScore >= 50 ? "text-yellow-400" : "text-red-400"}`}>
                  {learner.overallScore}%
                </span>
              </div>
              <div className="col-span-1 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Target className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-foreground">{learner.completionRate}%</span>
                </div>
              </div>
              <div className="col-span-1 text-center text-xs text-foreground">{learner.totalRetries}</div>
              <div className="col-span-1 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Zap className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-foreground">{learner.timeSpentHours.toFixed(0)}h</span>
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className={`text-xs ${daysSince > 14 ? "text-red-400" : daysSince > 7 ? "text-yellow-400" : "text-muted-foreground"}`}>
                    {daysSince}d ago
                  </span>
                </div>
              </div>
              <div className="col-span-1 flex justify-center">
                <RiskBadge level={learner.riskLevel} />
              </div>
              <div className="col-span-1 flex justify-end">
                <Link href={`/learners/${learner.id}`} className="text-xs text-primary hover:underline">
                  View
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

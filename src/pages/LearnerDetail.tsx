"use client";

import { useParams, Link } from "wouter";
import { useGetLearner, getGetLearnerQueryKey } from "@workspace/api-client-react";
import {
  ArrowLeft,
  Target,
  Zap,
  Clock,
  RotateCcw,
  CheckCircle,
  XCircle,
  MessageCircle,
  Bot,
  User,
} from "lucide-react";
import RiskBadge from "../components/RiskBadge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function LearnerDetail() {
  const { id } = useParams<{ id: string }>();
  const numId = parseInt(id ?? "0", 10);
  const { data, isLoading } = useGetLearner(numId, {
    query: { enabled: !!numId, queryKey: getGetLearnerQueryKey(numId) },
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-8 bg-card rounded w-40" />
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-20 bg-card rounded-lg border border-card-border" />)}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Learner not found</p>
        <Link href="/learners" className="text-primary text-sm hover:underline mt-2 inline-block">Back to Learners</Link>
      </div>
    );
  }

  const sentimentColor: Record<string, string> = {
    positive: "text-emerald-400",
    neutral: "text-muted-foreground",
    negative: "text-red-400",
  };

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/learners" className="p-1.5 rounded hover:bg-accent transition-colors">
          <ArrowLeft className="h-4 w-4 text-muted-foreground" />
        </Link>
        <div className="flex items-center gap-3 flex-1">
          <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">{data.name.charAt(0)}</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">{data.name}</h1>
            <p className="text-xs text-muted-foreground">{data.email} · {data.cohortName}</p>
          </div>
          <div className="ml-auto">
            <RiskBadge level={data.riskLevel} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Score", value: `${data.overallScore}%`, icon: Target, color: data.overallScore >= 70 ? "text-emerald-400" : data.overallScore >= 50 ? "text-yellow-400" : "text-red-400" },
          { label: "Completion", value: `${data.completionRate}%`, icon: CheckCircle, color: "text-chart-5" },
          { label: "Retries", value: data.totalRetries, icon: RotateCcw, color: "text-orange-400" },
          { label: "Hours Spent", value: `${data.timeSpentHours}h`, icon: Zap, color: "text-primary" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-card border border-card-border rounded-lg p-3 flex items-center gap-3">
            <Icon className={`h-5 w-5 flex-shrink-0 ${color}`} />
            <div>
              <div className="text-xs text-muted-foreground">{label}</div>
              <div className="text-base font-bold text-foreground">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {data.stuckModules.length > 0 && (
        <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
          <p className="text-xs font-semibold text-red-400 uppercase tracking-wide mb-2">Stuck On</p>
          <div className="flex flex-wrap gap-2">
            {data.stuckModules.map((m, i) => (
              <span key={i} className="px-2 py-1 bg-red-500/10 border border-red-500/25 text-red-300 rounded text-xs">{m}</span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.modulePerformance.length > 0 && (
          <div className="bg-card border border-card-border rounded-lg p-4">
            <h2 className="text-sm font-semibold text-foreground mb-4">Module Performance</h2>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.modulePerformance} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 14%)" />
                  <XAxis dataKey="moduleName" tick={{ fontSize: 9, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} interval={0} angle={-20} textAnchor="end" height={45} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ background: "hsl(222 25% 9%)", border: "1px solid hsl(215 18% 14%)", borderRadius: 6, fontSize: 11 }}
                    labelStyle={{ color: "hsl(210 20% 96%)" }}
                    itemStyle={{ color: "hsl(168 76% 42%)" }}
                  />
                  <Bar dataKey="score" fill="hsl(168 76% 42%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 space-y-1.5">
              {data.modulePerformance.map(mp => (
                <div key={mp.moduleId} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground truncate flex-1 mr-2">{mp.moduleName}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-muted-foreground">{mp.retries} retries</span>
                    {mp.completed ? (
                      <CheckCircle className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <XCircle className="h-3 w-3 text-red-400" />
                    )}
                    <span className={`font-bold w-8 text-right ${mp.score >= 70 ? "text-emerald-400" : mp.score >= 50 ? "text-yellow-400" : "text-red-400"}`}>
                      {mp.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.weeklyActivity.length > 0 && (
          <div className="bg-card border border-card-border rounded-lg p-4">
            <h2 className="text-sm font-semibold text-foreground mb-4">Weekly Activity</h2>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.weeklyActivity} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 14%)" />
                  <XAxis dataKey="week" tick={{ fontSize: 10, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(215 12% 55%)" }} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: "hsl(222 25% 9%)", border: "1px solid hsl(215 18% 14%)", borderRadius: 6, fontSize: 11 }}
                    labelStyle={{ color: "hsl(210 20% 96%)" }}
                    itemStyle={{ color: "hsl(38 92% 58%)" }}
                  />
                  <Line type="monotone" dataKey="hoursSpent" stroke="hsl(38 92% 58%)" strokeWidth={2} dot={{ fill: "hsl(38 92% 58%)", r: 3 }} name="Hours Spent" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <Clock className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Last active: {new Date(data.lastActiveAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {data.feedbackLogs.length > 0 && (
        <div className="bg-card border border-card-border rounded-lg p-4">
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
            Feedback Log
          </h2>
          <div className="space-y-3">
            {data.feedbackLogs.map(log => (
              <div key={log.id} className="flex gap-3">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${log.type === "ai" ? "bg-primary/10 border border-primary/20" : "bg-blue-400/10 border border-blue-400/20"}`}>
                  {log.type === "ai" ? <Bot className="h-3 w-3 text-primary" /> : <User className="h-3 w-3 text-blue-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-medium text-foreground">{log.type === "ai" ? "AI Feedback" : "Learner"}</span>
                    <span className={`text-[10px] ${sentimentColor[log.sentiment]}`}>{log.sentiment}</span>
                    <span className="text-[10px] text-muted-foreground ml-auto">{new Date(log.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

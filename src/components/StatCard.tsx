import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: number;
  trendLabel?: string;
}

export default function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  iconColor = "text-primary",
  trend,
  trendLabel,
}: StatCardProps) {
  const trendUp = trend !== undefined && trend > 0;
  const trendDown = trend !== undefined && trend < 0;

  return (
    <div className="bg-card border border-card-border rounded-lg p-4 flex flex-col gap-3 hover:border-border transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{label}</span>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </div>
      <div>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {sub && <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>}
      </div>
      {trend !== undefined && (
        <div className={`text-xs font-medium ${trendUp ? "text-emerald-400" : trendDown ? "text-red-400" : "text-muted-foreground"}`}>
          {trendUp ? "+" : ""}{trend}% {trendLabel ?? "WoW"}
        </div>
      )}
    </div>
  );
}

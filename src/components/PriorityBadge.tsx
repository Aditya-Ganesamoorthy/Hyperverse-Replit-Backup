type Priority = "critical" | "high" | "medium" | "low";

const styles: Record<Priority, string> = {
  critical: "bg-red-500/15 text-red-400 border border-red-500/30 font-semibold",
  high: "bg-orange-500/15 text-orange-400 border border-orange-500/30 font-semibold",
  medium: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
};

export default function PriorityBadge({ priority }: { priority: string }) {
  const p = priority as Priority;
  return (
    <span className={`px-2 py-0.5 rounded text-[11px] uppercase tracking-wide ${styles[p] ?? styles.low}`}>
      {priority}
    </span>
  );
}

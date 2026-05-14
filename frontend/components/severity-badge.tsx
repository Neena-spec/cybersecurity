import { cn } from "@/lib/utils";

const styles = {
  critical: "border-red-400/40 bg-red-500/15 text-red-200",
  high: "border-orange-400/40 bg-orange-500/15 text-orange-200",
  medium: "border-amber-400/40 bg-amber-500/15 text-amber-100",
  low: "border-emerald-400/40 bg-emerald-500/15 text-emerald-100",
};

type Severity = keyof typeof styles;

export function SeverityBadge({ severity }: { severity: string }) {
  const tone = severity.toLowerCase() as Severity;

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-md border px-2.5 text-xs font-medium capitalize",
        styles[tone] ?? "border-slate-500/40 bg-slate-500/15 text-slate-200",
      )}
    >
      {severity}
    </span>
  );
}

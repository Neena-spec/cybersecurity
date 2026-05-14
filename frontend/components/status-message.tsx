import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const styles = {
  error: "border-red-400/30 bg-red-500/10 text-red-100",
  success: "border-emerald-400/30 bg-emerald-500/10 text-emerald-100",
  info: "border-primary/30 bg-primary/10 text-foreground",
};

const icons = {
  error: AlertCircle,
  success: CheckCircle2,
  info: Info,
};

export function StatusMessage({
  tone,
  children,
  className,
}: {
  tone: keyof typeof styles;
  children: ReactNode;
  className?: string;
}) {
  const Icon = icons[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2 rounded-md border p-3 text-sm", styles[tone], className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

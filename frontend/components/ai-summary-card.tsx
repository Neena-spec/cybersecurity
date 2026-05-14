"use client";

import { motion } from "framer-motion";
import { BrainCircuit } from "lucide-react";

import { SeverityBadge } from "@/components/severity-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AiSummaryCard({
  title,
  severity,
  body,
  recommendation,
  index,
}: {
  title: string;
  severity: string;
  body: string;
  recommendation: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.28 }}
    >
      <Card className="h-full">
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="space-y-2">
            <CardTitle>{title}</CardTitle>
            <SeverityBadge severity={severity} />
          </div>
          <BrainCircuit className="h-5 w-5 text-primary" aria-hidden="true" />
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <p className="leading-6 text-muted-foreground">{body}</p>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-medium uppercase text-muted-foreground">Recommendation</p>
            <p className="mt-2 leading-6">{recommendation}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

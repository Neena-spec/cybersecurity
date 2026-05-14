"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Download, ListChecks, ShieldAlert, Tags } from "lucide-react";

import { SeverityBadge } from "@/components/severity-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AlertAnalysisResponse } from "@/lib/api";
import { exportAlertAnalysisPdf } from "@/lib/pdf-export";

export function AnalyzerResultCard({
  result,
  timestamp,
}: {
  result: AlertAnalysisResponse;
  timestamp: Date;
}) {
  const items = [
    {
      label: "AI Summary",
      value: result.summary,
      icon: BrainCircuit,
    },
    {
      label: "Threat Category",
      value: result.threat_type,
      icon: Tags,
    },
    {
      label: "Recommendations",
      value: result.recommendation,
      icon: ListChecks,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="space-y-2">
            <CardTitle>AI Analysis Result</CardTitle>
            <p className="text-sm text-muted-foreground">
              Generated {timestamp.toLocaleString()} by CyberShield AI backend.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <SeverityBadge severity={result.severity} />
            <Button
              size="sm"
              variant="outline"
              onClick={() => exportAlertAnalysisPdf({ result, timestamp })}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-md border bg-background p-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase text-muted-foreground">
              <ShieldAlert className="h-4 w-4 text-primary" aria-hidden="true" />
              Severity
            </div>
            <p className="mt-2 text-lg font-semibold capitalize">{result.severity}</p>
          </div>

          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.25 }}
                className="rounded-md border bg-background p-4"
              >
                <div className="flex items-center gap-2 text-xs font-medium uppercase text-muted-foreground">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {item.label}
                </div>
                <p className="mt-2 leading-6">{item.value}</p>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>
    </motion.div>
  );
}

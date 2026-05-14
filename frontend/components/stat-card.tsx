"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  label,
  value,
  change,
  status,
  index,
}: {
  label: string;
  value: string;
  change: string;
  status: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.28 }}
    >
      <Card>
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-3 text-3xl font-semibold">{value}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-primary">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground">{change}</span>
            <span className="rounded-md border bg-background px-2 py-1 text-foreground">{status}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

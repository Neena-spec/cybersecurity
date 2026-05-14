"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { SeverityBadge } from "@/components/severity-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  recentAlertTimeline,
  severityDistributionData,
  threatCategoryData,
} from "@/lib/mock-data";

export function DashboardAnalytics() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Threat Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 min-h-72 min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={threatCategoryData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={92}
                      paddingAngle={3}
                      stroke="hsl(var(--card))"
                      strokeWidth={3}
                    >
                      {threatCategoryData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <ChartSkeleton />
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {threatCategoryData.map((category) => (
                <div key={category.name} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    {category.name}
                  </span>
                  <span className="font-medium">{category.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06, duration: 0.3 }}
      >
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 min-h-80 min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={severityDistributionData} margin={{ left: -24, right: 8 }}>
                    <XAxis
                      dataKey="severity"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--secondary) / 0.45)" }}
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Bar dataKey="alerts" radius={[6, 6, 0, 0]} barSize={42}>
                      {severityDistributionData.map((entry) => (
                        <Cell key={entry.severity} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <ChartSkeleton />
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.3 }}
      >
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Recent Alerts Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {recentAlertTimeline.map((alert, index) => (
                <div key={`${alert.time}-${alert.title}`} className="relative pl-6">
                  {index !== recentAlertTimeline.length - 1 ? (
                    <span className="absolute left-[7px] top-4 h-[calc(100%+1.25rem)] w-px bg-border" />
                  ) : null}
                  <span className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border border-primary bg-background shadow-[0_0_0_4px_hsl(var(--primary)/0.12)]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">{alert.title}</p>
                    <SeverityBadge severity={alert.severity} />
                  </div>
                  <p className="mt-1 text-xs text-primary">{alert.time}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{alert.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}

function ChartSkeleton() {
  return <div className="h-full w-full animate-pulse rounded-md border bg-background" />;
}

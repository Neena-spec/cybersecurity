import { AlertTriangle, Bot, ShieldCheck } from "lucide-react";

import { AiSummaryCard } from "@/components/ai-summary-card";
import { AlertTable } from "@/components/alert-table";
import { AnimatedSection } from "@/components/animated-section";
import { DashboardAnalytics } from "@/components/dashboard-analytics";
import { PageHeading } from "@/components/page-heading";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aiSummaries, dashboardStats } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <AnimatedSection>
      <PageHeading
        eyebrow="Dashboard"
        title="Cybersecurity posture at a glance"
        description="Monitor active alerts, AI triage summaries, and operational readiness from a focused SOC dashboard."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} index={index} />
        ))}
      </section>

      <DashboardAnalytics />

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <AlertTable />

        <Card>
          <CardHeader>
            <CardTitle>Response Readiness</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { icon: AlertTriangle, label: "Critical alerts", value: "3 unresolved" },
              { icon: Bot, label: "AI summaries", value: "Fresh within 5 min" },
              { icon: ShieldCheck, label: "Containment playbooks", value: "8 available" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.value}</span>
                </div>
              );
            })}
            <Button className="w-full" variant="secondary">
              Open incident workspace
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        {aiSummaries.map((summary, index) => (
          <AiSummaryCard key={summary.title} {...summary} index={index} />
        ))}
      </section>
    </AnimatedSection>
  );
}

import { Download, FileText, ShieldAlert } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { reportItems } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <AnimatedSection>
      <PageHeading
        eyebrow="Reports"
        title="Security reporting workspace"
        description="Review generated reports, operational metrics, and recurring cybersecurity summaries."
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Report Library</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reportItems.map((report) => (
                <div key={report.name} className="flex flex-col gap-3 rounded-md border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                    <div>
                      <p className="font-medium">{report.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {report.owner} · Updated {report.updated}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-md border px-2.5 py-1 text-xs text-muted-foreground">
                      {report.status}
                    </span>
                    <Button variant="ghost" size="icon" aria-label={`Download ${report.name}`}>
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Risk Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Mean time to triage", "11m"],
              ["Critical alerts closed", "87%"],
              ["Top threat type", "Credential Access"],
              ["High-risk assets", "14"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-sm font-semibold">{value}</span>
              </div>
            ))}
            <div className="rounded-md border border-amber-400/30 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-amber-100">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                Reporting note
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Credential-related alerts are trending above baseline and should stay in the weekly executive brief.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </AnimatedSection>
  );
}

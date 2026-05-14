"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, FileSearch, Loader2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { AnalyzerResultCard } from "@/components/analyzer-result-card";
import { AnimatedSection } from "@/components/animated-section";
import { LoadingCard } from "@/components/loading-card";
import { PageHeading } from "@/components/page-heading";
import { StatusMessage } from "@/components/status-message";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { analyzeAlert, ApiError, type AlertAnalysisResponse } from "@/lib/api";

const sampleAlert =
  "EDR Alert: Suspicious LSASS memory access detected on FIN-WKS-022. Process: invoice-viewer.exe. User: finance. Multiple credential-related detections fired within 3 minutes.";

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function AlertAnalyzerPage() {
  const [alertText, setAlertText] = useState(sampleAlert);
  const [result, setResult] = useState<AlertAnalysisResponse | null>(null);
  const [analysisTimestamp, setAnalysisTimestamp] = useState<Date | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  async function handleAnalyze() {
    const trimmedAlert = alertText.trim();

    if (trimmedAlert.length < 10) {
      showToast("error", "Paste at least 10 characters of raw alert text.");
      setError("Alert text is too short to analyze.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analysis = await analyzeAlert({ alert_text: trimmedAlert });
      setResult(analysis);
      setAnalysisTimestamp(new Date());
      showToast("success", "Alert analyzed successfully.");
    } catch (caughtError) {
      const message =
        caughtError instanceof ApiError
          ? caughtError.message
          : "Could not connect to the CyberShield AI backend.";
      setError(message);
      showToast("error", message);
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleLoadSample() {
    setAlertText(sampleAlert);
    setError(null);
    showToast("success", "Sample alert loaded.");
  }

  function showToast(type: "success" | "error", message: string) {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 3200);
  }

  return (
    <AnimatedSection>
      <PageHeading
        eyebrow="Alert Analyzer"
        title="Turn raw alerts into analyst-ready summaries"
        description="Paste a raw cybersecurity alert and send it to the FastAPI backend for AI-powered summarization, severity, category, and remediation guidance."
      />

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CardHeader>
            <CardTitle>Raw Alert Text</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              aria-label="Raw cybersecurity alert text"
              value={alertText}
              onChange={(event) => setAlertText(event.target.value)}
              className="min-h-72"
              placeholder="Paste SIEM, EDR, IAM, firewall, or email security alert text..."
              disabled={isAnalyzing}
            />

            <AnimatePresence>
              {error ? (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <StatusMessage tone="error">{error}</StatusMessage>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={handleAnalyze} disabled={isAnalyzing}>
                {isAnalyzing ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {isAnalyzing ? "Analyzing..." : "Analyze alert"}
              </Button>
              <Button variant="outline" onClick={handleLoadSample} disabled={isAnalyzing}>
                <FileSearch className="h-4 w-4" aria-hidden="true" />
                Load sample
              </Button>
            </div>
          </CardContent>
        </Card>

        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              aria-live="polite"
            >
              <LoadingCard />
            </motion.div>
          ) : result ? (
            <AnalyzerResultCard
              key="result"
              result={result}
              timestamp={analysisTimestamp ?? new Date()}
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Analysis Output</CardTitle>
                </CardHeader>
                <CardContent className="flex min-h-72 items-center justify-center text-center">
                  <div className="max-w-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-secondary text-primary">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      Run an analysis to see AI summary, severity, threat category, and remediation guidance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Toast toast={toast} />
    </AnimatedSection>
  );
}

function Toast({ toast }: { toast: ToastState }) {
  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border bg-card p-4 text-sm shadow-xl"
        >
          <div className="flex items-start gap-3">
            {toast.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 text-red-300" aria-hidden="true" />
            )}
            <p className="leading-5">{toast.message}</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

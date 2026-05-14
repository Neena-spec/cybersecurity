"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  BarChart3,
  Bot,
  FileText,
  LayoutDashboard,
  Radar,
  SearchCode,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyzer", label: "Alert Analyzer", icon: SearchCode },
  { href: "/chatbot", label: "Chatbot", icon: Bot },
  { href: "/reports", label: "Reports", icon: FileText },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r bg-card/80 backdrop-blur xl:block">
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center gap-3 border-b px-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">CyberShield AI</p>
              <h1 className="text-lg font-semibold">SOC Command</h1>
            </div>
          </div>

          <nav className="flex-1 space-y-2 px-4 py-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                    active && "bg-secondary text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-y-2 left-0 w-1 rounded-r bg-primary"
                    />
                  ) : null}
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t p-4">
            <div className="rounded-lg border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Radar className="h-4 w-4 text-primary" aria-hidden="true" />
                Live telemetry
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Mock data mode is active while backend workflows are wired into the UI.
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="xl:pl-72">
        <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 xl:px-8">
            <div className="flex items-center gap-3 xl:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-semibold">CyberShield AI</span>
            </div>
            <div className="hidden items-center gap-2 text-sm text-muted-foreground xl:flex">
              <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
              Security operations dashboard
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground xl:hidden",
                    pathname === item.href && "bg-secondary text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </header>

        <main id="main-content" className="px-4 py-6 sm:px-6 xl:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export const dashboardStats = [
  {
    label: "Active Alerts",
    value: "24",
    change: "+6 since yesterday",
    status: "Triage queue",
  },
  {
    label: "Threat Score",
    value: "72",
    change: "High attention",
    status: "Elevated",
  },
  {
    label: "Protected Assets",
    value: "1,284",
    change: "98.7% coverage",
    status: "Healthy",
  },
  {
    label: "AI Reviews",
    value: "318",
    change: "42 automated today",
    status: "Live",
  },
];

export const threatCategoryData = [
  { name: "Credential Access", value: 34, color: "#ef4444" },
  { name: "Phishing", value: 27, color: "#f59e0b" },
  { name: "Malware", value: 18, color: "#14b8a6" },
  { name: "Exfiltration", value: 12, color: "#38bdf8" },
  { name: "Policy Violation", value: 9, color: "#a78bfa" },
] as const;

export const severityDistributionData = [
  { severity: "Critical", alerts: 9, fill: "#ef4444" },
  { severity: "High", alerts: 17, fill: "#f97316" },
  { severity: "Medium", alerts: 31, fill: "#f59e0b" },
  { severity: "Low", alerts: 22, fill: "#10b981" },
] as const;

export const recentAlertTimeline = [
  {
    time: "09:42",
    title: "Credential dump behavior",
    description: "EDR detected LSASS access from an unsigned process.",
    severity: "critical",
  },
  {
    time: "09:28",
    title: "DNS tunneling pattern",
    description: "Network monitor flagged repetitive long-label DNS queries.",
    severity: "high",
  },
  {
    time: "09:10",
    title: "Impossible travel login",
    description: "IAM sign-in occurred from two regions within 7 minutes.",
    severity: "medium",
  },
  {
    time: "08:55",
    title: "Attachment sandbox hit",
    description: "Email security isolated a suspicious invoice attachment.",
    severity: "medium",
  },
  {
    time: "08:39",
    title: "Blocked unsigned binary",
    description: "Endpoint policy blocked an untrusted executable.",
    severity: "low",
  },
] as const;

export const alerts = [
  {
    id: "AL-1048",
    title: "Credential dump behavior detected",
    source: "EDR",
    asset: "FIN-WKS-022",
    severity: "critical",
    status: "Escalated",
    time: "4m ago",
  },
  {
    id: "AL-1047",
    title: "Suspicious outbound DNS tunneling",
    source: "Network",
    asset: "APP-SRV-014",
    severity: "high",
    status: "Investigating",
    time: "18m ago",
  },
  {
    id: "AL-1046",
    title: "Multiple failed admin logins",
    source: "IAM",
    asset: "azure-admin",
    severity: "medium",
    status: "Queued",
    time: "31m ago",
  },
  {
    id: "AL-1045",
    title: "New mailbox forwarding rule",
    source: "Email",
    asset: "jordan@company.test",
    severity: "medium",
    status: "Review",
    time: "45m ago",
  },
  {
    id: "AL-1044",
    title: "Unsigned binary blocked",
    source: "Endpoint",
    asset: "OPS-WKS-118",
    severity: "low",
    status: "Contained",
    time: "1h ago",
  },
] as const;

export const aiSummaries = [
  {
    title: "Credential Access Campaign",
    severity: "critical",
    body: "Three endpoint alerts and one IAM anomaly indicate a likely credential theft attempt against finance users.",
    recommendation: "Isolate FIN-WKS-022, revoke active sessions, and rotate privileged credentials.",
  },
  {
    title: "Possible DNS Exfiltration",
    severity: "high",
    body: "APP-SRV-014 is generating repetitive long-domain DNS queries to an uncategorized destination.",
    recommendation: "Block the domain, capture DNS logs, and inspect recent deployment artifacts.",
  },
  {
    title: "Mailbox Rule Abuse",
    severity: "medium",
    body: "A new external forwarding rule was created shortly after impossible-travel login activity.",
    recommendation: "Disable forwarding, reset the account password, and review OAuth grants.",
  },
] as const;

export const reportItems = [
  { name: "Executive Risk Brief", owner: "SOC Lead", status: "Ready", updated: "Today" },
  { name: "Credential Exposure Review", owner: "IAM Team", status: "Draft", updated: "Today" },
  { name: "Weekly Attack Surface Trend", owner: "SecOps", status: "Scheduled", updated: "Tomorrow" },
  { name: "Incident Response Metrics", owner: "IR Team", status: "Ready", updated: "Yesterday" },
] as const;

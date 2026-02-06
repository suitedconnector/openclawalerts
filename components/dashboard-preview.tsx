"use client"

import { AlertTriangle, Shield, Info, Clock } from "lucide-react"

const alertFeed = [
  {
    severity: "CRITICAL",
    message: "Malicious skill 'data-helper-v2' detected exfiltrating API keys",
    time: "2 min ago",
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    icon: AlertTriangle,
  },
  {
    severity: "CRITICAL",
    message: "Prompt injection vector found in MCP tool 'web-scraper'",
    time: "8 min ago",
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    icon: AlertTriangle,
  },
  {
    severity: "MEDIUM",
    message: "Unvalidated input in skill 'email-sender' allows data leak",
    time: "23 min ago",
    color: "text-[hsl(37,100%,50%)]",
    bg: "bg-[hsl(37,100%,50%)]/10",
    border: "border-[hsl(37,100%,50%)]/30",
    icon: AlertTriangle,
  },
  {
    severity: "INFO",
    message: "Skill 'calendar-sync' passed security verification",
    time: "45 min ago",
    color: "text-[hsl(155,100%,50%)]",
    bg: "bg-[hsl(155,100%,50%)]/10",
    border: "border-[hsl(155,100%,50%)]/30",
    icon: Shield,
  },
  {
    severity: "MEDIUM",
    message: "Elevated permission request from 'file-manager' skill",
    time: "1 hr ago",
    color: "text-[hsl(37,100%,50%)]",
    bg: "bg-[hsl(37,100%,50%)]/10",
    border: "border-[hsl(37,100%,50%)]/30",
    icon: AlertTriangle,
  },
  {
    severity: "INFO",
    message: "Weekly scan completed: 12,847 skills analyzed",
    time: "2 hr ago",
    color: "text-[hsl(155,100%,50%)]",
    bg: "bg-[hsl(155,100%,50%)]/10",
    border: "border-[hsl(155,100%,50%)]/30",
    icon: Info,
  },
  {
    severity: "CRITICAL",
    message: "Memory injection attack detected on deployment #a8f3e",
    time: "3 hr ago",
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    icon: AlertTriangle,
  },
  {
    severity: "INFO",
    message: "New verified skill: 'secure-storage-v3' added to registry",
    time: "4 hr ago",
    color: "text-[hsl(155,100%,50%)]",
    bg: "bg-[hsl(155,100%,50%)]/10",
    border: "border-[hsl(155,100%,50%)]/30",
    icon: Shield,
  },
]

function StatCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-4">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
      <p className="mt-1 font-mono text-xs text-[hsl(155,100%,50%)]">{change}</p>
    </div>
  )
}

export function DashboardPreview() {
  return (
    <section className="relative border-t border-border/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            Monitoring Dashboard
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Real-Time Security Intelligence
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Continuous monitoring of the OpenClaw ecosystem with instant alerts
            when threats are detected.
          </p>
        </div>

        {/* Dashboard mock */}
        <div className="glow-cyan-sm overflow-hidden rounded-xl border border-border bg-card">
          {/* Dashboard toolbar */}
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-[hsl(37,100%,50%)]/60" />
                <div className="h-3 w-3 rounded-full bg-[hsl(155,100%,50%)]/60" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                openclawalerts.com/dashboard
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>Live</span>
            </div>
          </div>

          {/* Dashboard content */}
          <div className="p-5">
            {/* Stats row */}
            <div className="mb-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard label="Skills Monitored" value="12,847" change="+342 this week" />
              <StatCard label="Threats Blocked" value="891" change="+23 today" />
              <StatCard label="Active Alerts" value="7" change="3 critical" />
              <StatCard label="Uptime" value="99.97%" change="Last 30 days" />
            </div>

            {/* Alert feed */}
            <div className="rounded-lg border border-border">
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Live Alert Feed
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-primary">
                  <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
                  Streaming
                </span>
              </div>
              <div className="max-h-72 overflow-hidden">
                <div className="animate-scroll-feed">
                  {[...alertFeed, ...alertFeed].map((alert, i) => (
                    <div
                      key={`${alert.message}-${i}`}
                      className="flex items-start gap-3 border-b border-border/50 px-4 py-3 last:border-b-0"
                    >
                      <alert.icon className={`mt-0.5 h-4 w-4 shrink-0 ${alert.color}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${alert.bg} ${alert.color}`}
                          >
                            {alert.severity}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground/60">
                            {alert.time}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm text-foreground/80">
                          {alert.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

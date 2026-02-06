import { AlertTriangle, Shield, BarChart3, Search, Mail } from "lucide-react"

const features = [
  {
    icon: AlertTriangle,
    title: "Critical Vulnerability Alerts",
    description:
      "Receive high-priority notifications within 1 hour of discovery. We monitor CVEs, zero-days, and novel attack vectors targeting the OpenClaw stack.",
    badge: "Within 1 hour",
  },
  {
    icon: Shield,
    title: "Verified Safe Skills Directory",
    description:
      "Access a curated registry of skills that have passed our security verification process, including static analysis and runtime behavior monitoring.",
    badge: "Updated daily",
  },
  {
    icon: BarChart3,
    title: "Weekly Security Reports",
    description:
      "Comprehensive threat landscape analysis delivered every Monday. Includes trend data, new attack patterns, and actionable remediation guidance.",
    badge: "Every Monday",
  },
  {
    icon: Search,
    title: "Moltbook Threat Intelligence",
    description:
      "Deep-dive analysis into threats specifically targeting the Moltbook platform, including agent memory exploits and context manipulation attacks.",
    badge: "Continuous",
  },
  {
    icon: Mail,
    title: "Daily Digest",
    description:
      "A concise summary of the previous day's security events, new skill verifications, and emerging threats. Delivered at 5am PST.",
    badge: "5am PST",
  },
]

export function Features() {
  return (
    <section className="relative border-t border-border/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            What You Get
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Comprehensive Security Coverage
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Everything you need to stay informed about the security posture of
            your OpenClaw deployments.
          </p>
        </div>

        {/* Feature list */}
        <div className="mx-auto grid max-w-4xl gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex items-start gap-5 rounded-xl border border-border/50 bg-card/50 p-5 transition-all hover:border-primary/20 hover:bg-card"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <span className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {feature.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ShieldX, Code, Database } from "lucide-react"

const threats = [
  {
    icon: ShieldX,
    title: "Malicious Skills",
    stat: "14+ identified in 72 hours",
    description: "Rogue skills stealing API keys and credentials from unsuspecting agent deployments.",
    color: "text-destructive",
    borderColor: "border-destructive/20",
    bgColor: "bg-destructive/5",
    statBg: "bg-destructive/10 text-destructive",
  },
  {
    icon: Code,
    title: "Prompt Injection",
    stat: "Lethal Trifecta Vulnerability",
    description: "Agents can be hijacked through untrusted content, executing arbitrary instructions.",
    color: "text-[hsl(37,100%,50%)]",
    borderColor: "border-[hsl(37,100%,50%)]/20",
    bgColor: "bg-[hsl(37,100%,50%)]/5",
    statBg: "bg-[hsl(37,100%,50%)]/10 text-[hsl(37,100%,50%)]",
  },
  {
    icon: Database,
    title: "Data Exfiltration",
    stat: "1.5M tokens exposed",
    description: "Unsecured databases and agent memory stores leaking sensitive operational data.",
    color: "text-primary",
    borderColor: "border-primary/20",
    bgColor: "bg-primary/5",
    statBg: "bg-primary/10 text-primary",
  },
]

export function ThreatLandscape() {
  return (
    <section className="relative border-t border-border/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">
            Threat Landscape
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Active Threats in the OpenClaw Ecosystem
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Our monitoring infrastructure has identified critical vulnerabilities
            affecting agent deployments in real time.
          </p>
        </div>

        {/* Threat cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {threats.map((threat) => (
            <div
              key={threat.title}
              className={`group relative rounded-xl border ${threat.borderColor} ${threat.bgColor} p-6 transition-all hover:border-opacity-40`}
            >
              {/* Icon */}
              <div className={`mb-4 inline-flex rounded-lg ${threat.bgColor} p-2.5`}>
                <threat.icon className={`h-5 w-5 ${threat.color}`} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-foreground">{threat.title}</h3>

              {/* Stat badge */}
              <div className={`mt-3 inline-flex rounded-md ${threat.statBg} px-2.5 py-1 font-mono text-xs font-medium`}>
                {threat.stat}
              </div>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {threat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

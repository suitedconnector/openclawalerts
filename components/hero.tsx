import { Users } from "lucide-react"
import { EmailSignup } from "./email-signup"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-grid-pattern pt-20">
      {/* Radial gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, transparent 0%, hsl(230 60% 7%) 100%)",
        }}
      />

      {/* Scanline overlay */}
      <div className="scanline pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Live badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 font-mono text-sm text-primary">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          <span>LIVE: Monitoring 145K+ OpenClaw Deployments</span>
        </div>

        {/* Headline */}
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          OpenClaw Security.
          <br />
          <span className="text-glow-cyan text-primary">Monitored 24/7.</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Real-time alerts for vulnerabilities, malicious skills, and prompt
          injection attacks targeting AI agent infrastructure.
        </p>

        {/* CTA */}
        <div id="hero-signup" className="mt-10 flex justify-center">
          <EmailSignup variant="hero" />
        </div>

        {/* Trust indicator */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground/70">
          <Users className="h-4 w-4" />
          <span>Trusted by 2,000+ developers and security teams</span>
        </div>
      </div>
    </section>
  )
}

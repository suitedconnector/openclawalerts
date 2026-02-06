import { EmailSignup } from "./email-signup"

export function CtaSection() {
  return (
    <section className="relative border-t border-border/50 py-24">
      {/* Background gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(187 100% 50% / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Don&apos;t Wait for a Breach
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          Get security intelligence delivered to your inbox. Stay ahead of
          threats targeting the OpenClaw ecosystem.
        </p>

        {/* CTA signup */}
        <div className="mt-8 flex justify-center">
          <EmailSignup variant="cta" />
        </div>

        <p className="mt-4 text-sm text-muted-foreground/60">
          Free forever. Premium features coming soon.
        </p>
        <p className="mt-1 text-xs text-muted-foreground/40">
          We never share your email. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}

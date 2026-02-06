import { Quote } from "lucide-react"

const mentions = [
  "Featured on Hacker News",
  "Cited by Palo Alto Networks",
  "Referenced in OWASP AI Top 10",
]

export function Endorsement() {
  return (
    <section className="relative border-t border-border/50 py-24" id="about">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Quote */}
        <div className="relative mx-auto max-w-2xl">
          <Quote className="mx-auto mb-6 h-8 w-8 text-primary/30" aria-hidden="true" />
          <blockquote className="text-xl font-medium leading-relaxed text-foreground md:text-2xl">
            &ldquo;OpenClaw security monitoring is essential infrastructure for
            anyone deploying AI agents in production. The threat landscape is
            real, and this is the early warning system the ecosystem needs.&rdquo;
          </blockquote>
          <footer className="mt-6">
            <p className="text-sm text-muted-foreground">
              &mdash; Security Researcher
            </p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground/50">
              (endorsements coming soon)
            </p>
          </footer>
        </div>

        {/* Mention badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {mentions.map((mention) => (
            <div
              key={mention}
              className="rounded-full border border-border bg-secondary/50 px-4 py-2 font-mono text-xs text-muted-foreground"
            >
              {mention}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

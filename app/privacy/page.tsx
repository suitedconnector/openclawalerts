import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Mail, MousePointerClick, Trash2, LinkIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy — OpenClaw Alerts",
  description:
    "How OpenClaw Alerts collects, uses, and protects your data. We keep it simple: your email for alerts, basic usage data for improvement, nothing else.",
}

const collectItems = [
  {
    icon: Mail,
    label: "Email address",
    detail: "For sending you security alerts",
  },
  {
    icon: MousePointerClick,
    label: "Usage data",
    detail: "Which emails you open, which links you click",
  },
]

const rightsItems = [
  {
    icon: LinkIcon,
    label: "Unsubscribe anytime",
    detail: "There's a link in every email we send",
  },
  {
    icon: Trash2,
    label: "Request data deletion",
    detail: "Email us and we'll wipe your data",
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative border-b border-border/50">
          <div className="bg-grid-pattern absolute inset-0 opacity-30" />
          <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/30">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 font-mono text-sm text-muted-foreground">
              Last updated: February 5, 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="flex flex-col gap-16">
            {/* What We Collect */}
            <section>
              <h2 className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-primary">
                What We Collect
              </h2>
              <div className="flex flex-col gap-4">
                {collectItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-lg border border-border/50 bg-card p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* How We Use It */}
            <section>
              <h2 className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-primary">
                How We Use It
              </h2>
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    Send you security alerts about OpenClaw agents and the
                    Moltbook ecosystem
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    Improve our content based on what you read
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {"Nothing else. We don't sell your data."}
                  </li>
                </ul>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-primary">
                Your Rights
              </h2>
              <div className="flex flex-col gap-4">
                {rightsItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-lg border border-border/50 bg-card p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                We use industry-standard email platforms to deliver alerts and
                manage subscriptions.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-primary">
                Contact
              </h2>
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <p className="text-sm text-muted-foreground">
                  {"Questions about this policy or your data? Reach us at "}
                  <a
                    href="mailto:hello@openclawalerts.com"
                    className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                  >
                    hello@openclawalerts.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

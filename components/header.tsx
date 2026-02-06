"use client"

import { useState } from "react"
import { Shield, Menu, X, Mail } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/", comingSoon: false },
  { label: "Alerts", href: "/alerts", comingSoon: true },
  { label: "Skills", href: "/skills", comingSoon: true },
  { label: "Blog", href: "/blog", comingSoon: true },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollToSignup = () => {
    const hero = document.getElementById("hero-signup")
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" })
      const input = hero.querySelector("input")
      input?.focus()
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/30">
            <Shield className="h-4 w-4 text-primary" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            OpenClaw <span className="text-primary">Alerts</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.comingSoon ? undefined : link.href}
              className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                link.comingSoon
                  ? "cursor-default text-muted-foreground/50"
                  : "text-foreground hover:text-primary"
              }`}
              aria-disabled={link.comingSoon}
              tabIndex={link.comingSoon ? -1 : undefined}
            >
              {link.label}
              {link.comingSoon && (
                <span className="ml-1.5 inline-flex rounded bg-secondary px-1.5 py-0.5 align-middle font-mono text-[10px] uppercase text-muted-foreground/60">
                  Soon
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={scrollToSignup}
          className="glow-cyan-sm hidden items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 lg:flex"
        >
          <Mail className="h-3.5 w-3.5" />
          Get Alerts
        </button>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          className="border-t border-border/50 bg-background/95 px-6 py-4 backdrop-blur-xl lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.comingSoon ? undefined : link.href}
                className={`rounded-md px-3 py-2.5 text-sm transition-colors ${
                  link.comingSoon
                    ? "cursor-default text-muted-foreground/50"
                    : "text-foreground hover:bg-secondary hover:text-primary"
                }`}
                aria-disabled={link.comingSoon}
                tabIndex={link.comingSoon ? -1 : undefined}
                onClick={() => !link.comingSoon && setMobileOpen(false)}
              >
                {link.label}
                {link.comingSoon && (
                  <span className="ml-1.5 inline-flex rounded bg-secondary px-1.5 py-0.5 align-middle font-mono text-[10px] uppercase text-muted-foreground/60">
                    Soon
                  </span>
                )}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              scrollToSignup()
            }}
            className="glow-cyan-sm mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
          >
            <Mail className="h-3.5 w-3.5" />
            Get Alerts
          </button>
        </nav>
      )}
    </header>
  )
}

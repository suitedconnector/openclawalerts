"use client"

import React from "react"

import { useState } from "react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"

interface EmailSignupProps {
  variant?: "hero" | "cta"
}

export function EmailSignup({ variant = "hero" }: EmailSignupProps) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error")
      setErrorMsg("Please enter a valid email address.")
      return
    }

    setStatus("loading")
    // Simulate submission
    setTimeout(() => {
      setStatus("success")
    }, 1500)
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-[hsl(155,100%,50%)]/30 bg-[hsl(155,100%,50%)]/5 px-5 py-4">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[hsl(155,100%,50%)]" />
        <div>
          <p className="text-sm font-medium text-foreground">You&apos;re on the list!</p>
          <p className="text-xs text-muted-foreground">
            We&apos;ll send your first security briefing within 24 hours.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div
        className={`flex items-center gap-2 rounded-lg border p-1.5 transition-all ${
          status === "error"
            ? "border-destructive/50 bg-destructive/5"
            : "border-border bg-secondary/50 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20"
        }`}
      >
        <input
          type="email"
          placeholder="engineer@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === "error") setStatus("idle")
          }}
          className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          aria-label="Email address"
          aria-invalid={status === "error"}
          disabled={status === "loading"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="glow-cyan-sm flex shrink-0 items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {variant === "hero" ? "Start Monitoring" : "Subscribe"}
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-xs text-destructive" role="alert">
          {errorMsg}
        </p>
      )}
    </form>
  )
}

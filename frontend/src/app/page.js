"use client"

import Link from "next/link"
import { useEffect } from "react"
import { Geist, Geist_Mono } from "next/font/google"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export default function Home() {
  return (
    <div
      className={`${geist.className} ${geistMono.className} antialiased min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center px-4`}
    >
      <div className="w-full max-w-6xl mx-auto grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center animate-fade-in">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs text-muted-foreground mb-4 backdrop-blur">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            Live, collaborative voting platform
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">Welcome to</p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                <span className="text-foreground">Vote</span>
                <span className="text-primary">Flow</span>
              </h1>
            </div>
          </div>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-6">
            Create immersive polls, watch results shift in real-time, and turn every vote into a story. Designed for
            teams, communities, and decision-makers who care about clarity and experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <span>Sign in</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border bg-card/60 text-sm font-medium hover:bg-card transition-colors"
            >
              Create free account
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-left">
            <div className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur">
              <p className="text-xs text-muted-foreground mb-1">Latency</p>
              <p className="text-xl font-semibold text-foreground">&lt; 200ms</p>
              <p className="text-[11px] text-muted-foreground mt-2">Real-time updates powered by Socket.IO rooms.</p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur">
              <p className="text-xs text-muted-foreground mb-1">Polls created</p>
              <p className="text-xl font-semibold text-foreground">10K+</p>
              <p className="text-[11px] text-muted-foreground mt-2">Scale from quick surveys to large events.</p>
            </div>
            <div className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur col-span-2 md:col-span-1">
              <p className="text-xs text-muted-foreground mb-1">Designed for clarity</p>
              <p className="text-sm text-muted-foreground">
                Clean charts, focused layouts, and a consistent visual language across the app.
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="absolute -inset-10 bg-gradient-to-tr from-primary/10 via-accent/10 to-transparent blur-3xl opacity-60" />
          <div className="relative rounded-2xl border border-border bg-card/80 shadow-xl p-5 backdrop-blur">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Live poll preview</p>
                <p className="text-sm font-medium text-foreground">"Which feature should we launch next?"</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-500 px-2 py-1 text-[11px] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            <div className="space-y-3 mb-4">
              {["Dark mode redesign", "Mobile-first dashboard", "Advanced analytics"].map((label, idx) => (
                <div key={label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{label}</span>
                    <span>{[48, 32, 20][idx]}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx === 0
                          ? "bg-chart-1"
                          : idx === 1
                          ? "bg-chart-2"
                          : "bg-chart-3"
                      }`}
                      style={{ width: `${[48, 32, 20][idx]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] text-muted-foreground border-t border-border pt-3">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  <span className="h-5 w-5 rounded-full bg-primary/20 border border-border" />
                  <span className="h-5 w-5 rounded-full bg-accent/20 border border-border" />
                  <span className="h-5 w-5 rounded-full bg-muted border border-border" />
                </div>
                <span>128 participants connected</span>
              </div>
              <span>Ends in &lt; 2 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

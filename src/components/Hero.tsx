"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div
          className="animate-float absolute -bottom-40 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[120px]"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-6 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
            Now in Public Beta
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Ship faster with{" "}
          <span className="animate-gradient bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            intelligent
          </span>{" "}
          workflows
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Velocita automates your team&apos;s repetitive tasks, connects your
          tools, and gives you real-time insights&mdash;so you can focus on
          building what matters.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <a
            href="#pricing"
            className="animate-pulse-glow rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-primary-dark"
          >
            Start Free Trial
          </a>
          <a
            href="#features"
            className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface dark:border-border-dark dark:hover:bg-surface-dark"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-20 max-w-4xl"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl dark:border-border-dark dark:bg-surface-dark">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 dark:border-border-dark">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-4 text-xs text-muted">
                dashboard.velocita.app
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 p-6">
              {[
                {
                  label: "Active Workflows",
                  value: "2,847",
                  change: "+12.5%",
                },
                {
                  label: "Time Saved",
                  value: "1,240h",
                  change: "+8.2%",
                },
                {
                  label: "Team Velocity",
                  value: "94.2%",
                  change: "+3.1%",
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                  className="rounded-xl border border-border bg-background p-4 dark:border-border-dark"
                >
                  <p className="text-xs text-muted">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-green-500">
                    {stat.change}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="h-32 rounded-xl border border-border bg-gradient-to-r from-primary/5 to-accent/5 dark:border-border-dark" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

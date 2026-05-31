"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const layers = [
  { id: "ui", label: "Next.js UI", sub: "Dashboard · Website", row: 0 },
  { id: "api", label: "NestJS API", sub: "REST · Webhooks", row: 1 },
  { id: "db", label: "PostgreSQL", sub: "Schema · Migrations", row: 2 },
  { id: "pay", label: "Stripe", sub: "Billing · Subscriptions", row: 3 },
  { id: "ai", label: "OpenRouter", sub: "AI · Inference", row: 4 },
];

export function AboutArchitectureVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)]" />

      <p className="relative font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
        System architecture
      </p>

      <div className="relative mt-6 space-y-3">
        {layers.map((layer, i) => (
          <div key={layer.id} className="relative">
            {i < layers.length - 1 && (
              <div className="absolute left-6 top-full z-0 h-3 w-px bg-gradient-to-b from-white/20 to-transparent" />
            )}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative flex items-center gap-4 rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-3 backdrop-blur-sm"
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5">
                <span className="font-mono text-xs font-bold text-zinc-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < layers.length - 1 && (
                  <motion.div
                    className="absolute -bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/60"
                    animate={{ y: [0, 8, 0], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.4,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold tracking-tight text-foreground">
                  {layer.label}
                </p>
                <p className="text-xs text-muted-foreground">{layer.sub}</p>
              </div>
              <motion.div
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-500/80"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
            </motion.div>
          </div>
        ))}
      </div>

      {/* Data flow indicator */}
      <motion.div
        className="relative mt-6 flex items-center justify-between rounded-lg border border-dashed border-white/10 px-4 py-3 font-mono text-[10px] text-muted-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <span>request</span>
        <motion.span
          className="text-white/40"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ───────────────►
        </motion.span>
        <span className="text-emerald-400/80">response</span>
      </motion.div>
    </div>
  );
}

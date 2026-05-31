"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const nodes = [
  { id: "next", label: "Next.js", x: 50, y: 12 },
  { id: "react", label: "React", x: 71, y: 20 },
  { id: "ts", label: "TypeScript", x: 86, y: 38 },
  { id: "openai", label: "OpenAI", x: 86, y: 62 },
  { id: "nest", label: "NestJS", x: 71, y: 80 },
  { id: "google", label: "Google", x: 50, y: 88 },
  { id: "aws", label: "AWS", x: 29, y: 80 },
  { id: "stripe", label: "Stripe", x: 14, y: 62 },
  { id: "docker", label: "Docker", x: 14, y: 38 },
  { id: "pg", label: "PostgreSQL", x: 29, y: 20 },
];

const edges = [
  ["next", "react"],
  ["react", "ts"],
  ["ts", "openai"],
  ["openai", "nest"],
  ["nest", "google"],
  ["google", "aws"],
  ["aws", "stripe"],
  ["stripe", "docker"],
  ["docker", "pg"],
  ["pg", "next"],
  ["react", "nest"],
  ["ts", "stripe"],
  ["openai", "aws"],
  ["next", "google"],
];

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export function HeroTechScene({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center",
        className
      )}
    >
      {/* Ambient glow */}
      <div className="absolute inset-[10%] rounded-full bg-white/[0.04] blur-3xl" />

      {/* Pulse rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full border border-white/[0.06]"
          style={{
            width: `${140 + i * 56}px`,
            height: `${140 + i * 56}px`,
            marginLeft: `${-(140 + i * 56) / 2}px`,
            marginTop: `${-(140 + i * 56) / 2}px`,
          }}
          animate={{ opacity: [0.5, 0.15, 0.5], scale: [1, 1.04, 1] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* SVG network */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-[8%] h-[84%] w-[84%]"
        aria-hidden
      >
        {edges.map(([a, b], i) => {
          const na = getNode(a);
          const nb = getNode(b);
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.3"
              strokeDasharray="2 2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1, strokeDashoffset: [0, -24] }}
              transition={{
                pathLength: { duration: 1, delay: i * 0.08 },
                opacity: { duration: 0.5, delay: i * 0.08 },
                strokeDashoffset: { duration: 2, repeat: Infinity, ease: "linear" },
              }}
            />
          );
        })}
      </svg>

      {/* Orbiting nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
        >
          <motion.div
            className="rounded-lg border border-white/15 bg-zinc-900/90 px-2 py-1 shadow-lg backdrop-blur-sm sm:px-2.5 sm:py-1.5"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="whitespace-nowrap font-mono text-[9px] font-medium text-zinc-200 sm:text-[10px]">
              {node.label}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Center core */}
      <motion.div
        className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-white/20 bg-zinc-950/90 shadow-[0_0_40px_-8px_rgba(255,255,255,0.15)] backdrop-blur-md"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <motion.div
          className="mb-2 h-8 w-8 rounded-lg border border-white/20 bg-white/5"
          animate={{ rotate: [0, 90, 180, 270, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-3 w-3 rounded-sm bg-white/80" />
          </div>
        </motion.div>
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-400">
          SaaS Core
        </span>
        <motion.span
          className="mt-1 flex items-center gap-1 font-mono text-[9px] text-emerald-400"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          live
        </motion.span>
      </motion.div>

      {/* Terminal snippet — bottom */}
      <motion.div
        className="absolute -bottom-2 left-0 right-0 mx-auto max-w-[90%] overflow-hidden rounded-lg border border-white/10 bg-black/80 font-mono text-[9px] backdrop-blur-md sm:text-[10px]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <div className="border-b border-white/10 px-3 py-1.5 text-zinc-500">
          ~/production
        </div>
        <div className="space-y-1 px-3 py-2 text-zinc-400">
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="text-emerald-400/80">→</span> deploy --stack full
          </motion.p>
          <p>
            <span className="text-zinc-500">✓</span> react · typescript · openai · stripe · aws
          </p>
        </div>
      </motion.div>
    </div>
  );
}

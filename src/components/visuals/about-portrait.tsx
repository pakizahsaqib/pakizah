"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AboutPortrait({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("relative", className)}
    >
      {/* Grid glow — mirrors illustration */}
      <div className="absolute -left-6 top-[15%] h-[55%] w-[45%]" aria-hidden>
        <div
          className="h-full w-full opacity-70"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 20% 50%, black, transparent)",
          }}
        />
      </div>

      <motion.div
        className="absolute -left-3 top-10 h-14 w-14 border border-white/10 bg-white/[0.03]"
        aria-hidden
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <div
        className="absolute -right-1 bottom-20 h-8 w-8 bg-zinc-800/80"
        aria-hidden
      />
      <div
        className="absolute right-6 top-6 h-5 w-5 bg-zinc-700/50"
        aria-hidden
      />

      <motion.div
        className="absolute left-0 top-1/3 h-28 w-28 -translate-y-1/2 rounded-full bg-white/[0.06] blur-3xl"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-black sm:aspect-[4/5]">
        <Image
          src="/images/about-portrait.png"
          alt="Pakizah Saqib"
          fill
          className="object-cover object-[center_15%]"
          sizes="(max-width: 1024px) 100vw, 480px"
          priority={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-transparent" />
      </div>
    </motion.div>
  );
}

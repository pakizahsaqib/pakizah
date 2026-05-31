"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ABOUT_IMAGE = "/images/about-me.png";

export function AboutDeveloperVisual({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("relative", className)}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-black">
        <Image
          src={ABOUT_IMAGE}
          alt="Illustration of a software engineer coding on a laptop"
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 480px"
          priority
          unoptimized
        />
      </div>
    </motion.div>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { SiteContainer } from "@/components/layout/site-container";
import { Button } from "@/components/ui/button";
import { HeroTechScene } from "@/components/visuals/hero-tech-scene";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-28">
      <SiteContainer className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center lg:justify-start"
          >
            <Logo size="hero" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-mono text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.06]"
          >
            {siteConfig.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-lg text-base leading-[1.7] text-muted-foreground lg:mx-0"
          >
            {siteConfig.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <Button size="lg" variant="secondary" asChild>
              <Link href="#contact">Contact me</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild className="px-4 text-muted-foreground hover:text-foreground">
              <Link href="#projects">View projects</Link>
            </Button>
          </motion.div>
        </div>

        <HeroTechScene className="mx-auto max-w-md lg:mx-0 lg:max-w-none" />
      </SiteContainer>
    </section>
  );
}

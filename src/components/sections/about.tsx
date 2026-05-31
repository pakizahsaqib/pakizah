"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteContainer } from "@/components/layout/site-container";
import { AboutDeveloperVisual } from "@/components/visuals/about-developer-visual";
import { Button } from "@/components/ui/button";
import { aboutContent, siteConfig } from "@/data/site";

export function About() {
  return (
    <section id="about" className="border-t border-border py-20 md:py-28">
      <SiteContainer className="relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <FadeIn>
              <AboutDeveloperVisual className="mx-auto max-w-xs sm:max-w-sm lg:mx-0 lg:max-w-none" />
            </FadeIn>
            {/* <FadeIn delay={0.15}>
              <AboutArchitectureVisual className="hidden sm:block" />
            </FadeIn> */}
          </div>

          <FadeIn delay={0.1} className="text-center lg:text-left">
            <SectionHeader
              label="About"
              title={aboutContent.title}
              align="center"
              className="mx-auto lg:mx-0 lg:text-left"
            />
            <div className="mt-6 space-y-4 text-base leading-[1.7] text-muted-foreground">
              {aboutContent.paragraphs.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button asChild>
                <Link href="#contact">Contact me</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="#projects">View projects</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </SiteContainer>
    </section>
  );
}

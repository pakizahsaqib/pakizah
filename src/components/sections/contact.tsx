"use client";

import Link from "next/link";
import { Mail, Code2, Users, FileText } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { SiteContainer } from "@/components/layout/site-container";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const contactMethods = [
  {
    title: "Write an email",
    value: siteConfig.email,
    href: siteConfig.links.email,
    icon: Mail,
    external: false,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/pakizahsaqib",
    href: siteConfig.links.linkedin,
    icon: Users,
    external: true,
  },
  {
    title: "GitHub",
    value: "github.com/pakizahsaqib",
    href: siteConfig.links.github,
    icon: Code2,
    external: true,
  },
  {
    title: "Resume",
    value: "View my resume",
    href: siteConfig.links.resume,
    icon: FileText,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border py-20 md:py-28">
      <SiteContainer>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="text-center lg:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Contact me
            </p>
            <h2 className="mt-4 font-mono text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              Let&apos;s talk!
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-[1.7] text-muted-foreground lg:mx-0">
              Feel free to reach out! I&apos;m open to opportunities building SaaS
              products, AI platforms, and developer tools — and I&apos;ll respond as
              soon as possible.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-xl border border-border/80 bg-zinc-950">
              {contactMethods.map((method, index) => (
                <div
                  key={method.title}
                  className={cn(
                    "flex gap-4 px-6 py-7 sm:px-8 sm:py-8",
                    index !== contactMethods.length - 1 &&
                      "border-b border-border/60"
                  )}
                >
                  <method.icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-foreground"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {method.title}
                    </p>
                    <Link
                      href={method.href}
                      target={method.external ? "_blank" : undefined}
                      rel={method.external ? "noopener noreferrer" : undefined}
                      className="mt-2 inline-block text-base text-foreground underline decoration-foreground/40 underline-offset-[6px] transition-colors hover:decoration-foreground"
                    >
                      {method.value}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </SiteContainer>
    </section>
  );
}

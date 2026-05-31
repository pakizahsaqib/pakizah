"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { SiteContainer } from "@/components/layout/site-container";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-border/30 bg-background/60 backdrop-blur-md transition-all duration-300",
          scrolled && "border-border/80 bg-background/95 shadow-sm",
          mobileOpen && "md:border-border/30"
        )}
      >
        <SiteContainer className="relative flex h-16 items-center justify-center md:h-20 md:justify-between">
          <div className="hidden md:flex md:flex-1 md:justify-start">
            <Logo size="header" />
          </div>

          <div className="md:hidden">
            <Logo size="header" />
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden flex-1 justify-end md:flex">
            <Button
              asChild
              variant="outline"
              className="h-9 rounded-none border-foreground px-5 text-xs uppercase tracking-widest transition-all hover:bg-foreground hover:text-background"
            >
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>

          <button
            type="button"
            className="absolute right-0 inline-flex h-9 w-9 items-center justify-center text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </SiteContainer>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-background md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <SiteContainer className="relative flex h-16 shrink-0 items-center justify-center border-b border-border">
            <Logo size="header" />
            <button
              type="button"
              className="absolute right-0 inline-flex h-9 w-9 items-center justify-center text-foreground"
              onClick={closeMobile}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </SiteContainer>

          <nav className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className="text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              variant="outline"
              className="mt-4 rounded-none border-foreground px-8 py-6 text-xs uppercase tracking-widest"
            >
              <Link href="#contact" onClick={closeMobile}>
                Contact Me
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}

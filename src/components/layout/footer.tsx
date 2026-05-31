import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { SiteContainer } from "@/components/layout/site-container";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <SiteContainer className="py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo size="footer" />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.tagline}. Building production SaaS, AI apps, and
              developer tools.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <p className="mb-3 text-sm font-medium">Navigate</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground">Home</Link>
                </li>
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium">Connect</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    LinkedIn
                  </Link>
                </li>
                <li>
                  <Link href={siteConfig.links.email} className="hover:text-foreground">
                    Email
                  </Link>
                </li>
                <li>
                  <Link href={siteConfig.links.resume} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    Resume
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </SiteContainer>
    </footer>
  );
}

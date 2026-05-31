import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "header" | "footer" | "hero";
}

const signatureSizes = {
  header: "text-[1.25rem] sm:text-[1.375rem]",
  hero: "text-[1.875rem] sm:text-[2.125rem]",
  footer: "text-[1.75rem] sm:text-[2rem]",
};

function SignatureText({
  size,
  className,
}: {
  size: keyof typeof signatureSizes;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-signature font-normal leading-none tracking-[0.01em] text-muted-foreground",
        signatureSizes[size],
        className
      )}
    >
      {siteConfig.name}
    </span>
  );
}

export function Logo({ className, size = "header" }: LogoProps) {
  if (size === "hero") {
    return (
      <div className={cn("inline-flex shrink-0 items-center", className)}>
        <SignatureText size="hero" />
      </div>
    );
  }

  if (size === "footer") {
    return (
      <Link
        href="/"
        className={cn(
          "group inline-flex shrink-0 items-center py-1 transition-opacity hover:opacity-90",
          className
        )}
        aria-label={`${siteConfig.name} — Home`}
      >
        <SignatureText
          size="footer"
          className="transition-colors group-hover:text-foreground/80"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 py-1 transition-opacity hover:opacity-90",
        className
      )}
      aria-label={`${siteConfig.name} — Home`}
    >
      <span className="relative size-9 shrink-0 overflow-hidden rounded-full ring-1 ring-white/10">
        <Image
          src="/images/about-portrait.png"
          alt=""
          fill
          className="object-cover object-[center_15%]"
          sizes="36px"
          priority
        />
      </span>
      <SignatureText
        size="header"
        className="transition-colors group-hover:text-foreground/80"
      />
    </Link>
  );
}

"use client";

import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  name: string;
  previewUrl?: string;
  className?: string;
}

export function ProjectPreview({
  name,
  previewUrl,
  className,
}: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-zinc-900",
        className
      )}
    >
      {previewUrl ? (
        <>
          <iframe
            src={previewUrl}
            title={`${name} preview`}
            className="pointer-events-none absolute left-0 top-0 h-[250%] w-[250%] origin-top-left scale-[0.4] border-0"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent" />
        </>
      ) : (
        <PlaceholderArt />
      )}
    </div>
  );
}

function PlaceholderArt() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `
          repeating-conic-gradient(
            from 0deg at 50% 50%,
            #27272a 0deg 10deg,
            #18181b 10deg 20deg
          )
        `,
      }}
    />
  );
}

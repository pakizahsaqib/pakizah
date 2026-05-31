import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Badge
        variant="secondary"
        className="mb-4 rounded-md px-2.5 py-1 text-xs font-normal uppercase tracking-widest"
      >
        {label}
      </Badge>
      <h2 className="font-mono text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-[1.7] text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

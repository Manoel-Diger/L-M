import { cn } from "@/lib/utils";

interface SlideEyebrowProps {
  label: string;
  accent?: "tech" | "finance";
  className?: string;
}

/** Rótulo curto acima do título de cada slide — funciona como "capítulo" da narrativa. */
export function SlideEyebrow({ label, accent = "tech", className }: SlideEyebrowProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "h-px w-8",
          accent === "tech" ? "bg-gradient-tech" : "bg-gradient-finance"
        )}
      />
      <span
        className={cn(
          "font-inter text-xs font-semibold uppercase tracking-[0.2em]",
          accent === "tech" ? "text-tech" : "text-finance"
        )}
      >
        {label}
      </span>
    </div>
  );
}

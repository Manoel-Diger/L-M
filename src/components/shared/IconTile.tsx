import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconTileProps {
  icon: LucideIcon;
  accent?: "tech" | "finance";
  size?: "sm" | "md";
  className?: string;
}

export function IconTile({ icon: Icon, accent = "tech", size = "md", className }: IconTileProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl",
        size === "md" ? "h-12 w-12" : "h-9 w-9",
        accent === "tech" ? "bg-tech/10 text-tech" : "bg-finance/10 text-finance",
        className
      )}
    >
      <Icon className={size === "md" ? "h-6 w-6" : "h-4 w-4"} strokeWidth={1.75} />
    </div>
  );
}

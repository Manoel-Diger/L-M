import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface SlideArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

export function SlideArrows({ onPrev, onNext, canGoPrev, canGoNext }: SlideArrowsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-1.5 rounded-full border border-border bg-card/80 p-1.5 shadow-card backdrop-blur transition-opacity hover:opacity-100">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Slide anterior"
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
          canGoPrev ? "text-foreground hover:bg-white/10" : "text-muted-foreground/30 cursor-not-allowed"
        )}
      >
        <ChevronUp className="h-4 w-4" />
      </button>
      <span className="h-4 w-px bg-border" />
      <button
        type="button"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Próximo slide"
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
          canGoNext ? "text-foreground hover:bg-white/10" : "text-muted-foreground/30 cursor-not-allowed"
        )}
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  );
}
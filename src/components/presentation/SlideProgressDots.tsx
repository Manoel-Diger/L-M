import { cn } from "@/lib/utils";
import { slideMeta } from "@/data/slidesContent";

interface SlideProgressDotsProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SlideProgressDots({ activeIndex, onSelect }: SlideProgressDotsProps) {
  return (
    <nav
      aria-label="Navegação entre slides"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 md:right-6 lg:flex"
    >
      {slideMeta.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelect(index)}
            className="group flex items-center gap-2.5"
            aria-current={isActive}
            aria-label={`Ir para o slide ${slide.label}`}
          >
            <span
              className={cn(
                "pointer-events-none whitespace-nowrap rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-medium text-muted-foreground opacity-0 shadow-card backdrop-blur transition-opacity duration-200 group-hover:opacity-100",
                isActive && "text-foreground"
              )}
            >
              {slide.label}
            </span>
            <span
              className={cn(
                "h-2 w-2 rounded-full border transition-all duration-300",
                isActive
                  ? "scale-125 border-transparent bg-gradient-tech"
                  : "border-muted-foreground/40 bg-transparent group-hover:border-foreground"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}

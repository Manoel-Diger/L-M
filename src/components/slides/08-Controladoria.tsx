import { forwardRef } from "react";
import { Stethoscope, Tags, PieChart, Target } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { controladoria } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

const icons = { Stethoscope, Tags, PieChart, Target };

export const Controladoria = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="controladoria" ref={ref}>
      <div className="mx-auto w-full max-w-6xl">
        <SlideEyebrow label={controladoria.eyebrow} accent="finance" className="mb-4" />
        
        <h2 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {controladoria.title}
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {controladoria.items.map((item, index) => {
            const Icon = icons[item.icon as keyof typeof icons];
            const itemNumber = String(index + 1).padStart(2, "0");

            return (
              <div
                key={item.title}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-finance/30 bg-card/60 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-finance/60 hover:shadow-glow-finance"
                )}
              >
                {/* Glow de Fundo no Hover */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-finance/15 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div>
                  {/* Topo do Card: Ícone e Índice */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-finance/30 bg-finance/10 text-finance transition-colors duration-300 group-hover:bg-finance group-hover:text-background">
                      {Icon && <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-mono text-xs font-bold text-finance/50 group-hover:text-finance">
                      {itemNumber}
                    </span>
                  </div>

                  {/* Título da Entrega */}
                  <h3 className="font-display text-base font-bold leading-snug text-foreground/95">
                    {item.title}
                  </h3>
                </div>

                {/* Rodapé do Card */}
                <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-3 text-[11px] font-semibold text-muted-foreground/70">
                  <span>Entrega Financeira</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-finance" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
});

Controladoria.displayName = "Controladoria";
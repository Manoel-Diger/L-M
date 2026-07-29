import { forwardRef } from "react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { StatNumber } from "../shared/StatNumber";
import { results } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

export const Resultados = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="resultados" ref={ref} className="text-center">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <SlideEyebrow label={results.eyebrow} className="mb-4" />
        
        <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {results.title}
        </h2>

        {/* Layout Flexbox com justify-center para garantir centralização perfeita independente do número de cards */}
        <div className="mt-12 flex w-full flex-wrap justify-center gap-6">
          {results.stats.map((stat) => {
            const isFinance = stat.accent === "finance";
            const accentBorderClass = isFinance ? "border-finance/30 hover:border-finance/60" : "border-tech/30 hover:border-tech/60";
            const accentGlowClass = isFinance ? "hover:shadow-glow-finance" : "hover:shadow-glow-tech";
            const accentBgClass = isFinance ? "bg-finance/10" : "bg-tech/10";
            const accentColorClass = isFinance ? "text-finance" : "text-tech";

            return (
              <div
                key={stat.label}
                className={cn(
                  "group relative flex w-full max-w-sm flex-col items-center justify-between overflow-hidden rounded-3xl border bg-card/60 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 sm:w-[360px]",
                  accentBorderClass,
                  accentGlowClass
                )}
              >
                {/* Efeito Glow no fundo do card */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    isFinance ? "bg-finance/20" : "bg-tech/20"
                  )}
                />

                {/* Badge da Área de Impacto */}
                <div className="mb-6">
                  <span
                    className={cn(
                      "rounded-full border px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest",
                      accentBgClass,
                      accentBorderClass,
                      accentColorClass
                    )}
                  >
                    {isFinance ? "Impacto Financeiro" : "Eficiência Operacional"}
                  </span>
                </div>

                {/* Componente do Número de Impacto */}
                <div className="my-2">
                  <StatNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    label=""
                    accent={stat.accent}
                    className="items-center text-center"
                  />
                </div>

                {/* Descrição do Resultado */}
                <p className="mt-4 text-sm font-semibold leading-relaxed text-muted-foreground/90">
                  {stat.label}
                </p>

                {/* Detalhe de Rodapé */}
                <div className="mt-6 flex w-full items-center justify-center gap-2 border-t border-border/40 pt-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">
                  <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", isFinance ? "bg-finance" : "bg-tech")} />
                  <span>Resultado Mensurável</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
});

Resultados.displayName = "Resultados";
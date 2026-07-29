import { forwardRef } from "react";
import { X, Check, Sparkles } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { comparison } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

export const Comparativo = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="comparativo" ref={ref}>
      <div className="mx-auto w-full max-w-5xl">
        <SlideEyebrow label={comparison.eyebrow} className="mb-4" />
        
        <h2 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
          {comparison.title}
        </h2>

        {/* Tabela de Comparação Visual */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border/60 bg-card/40 shadow-2xl backdrop-blur-xl">
          {/* Cabeçalho da Tabela */}
          <div className="grid grid-cols-12 items-center border-b border-border/60 bg-background/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <div className="col-span-4 p-5 md:col-span-4">Processo</div>
            <div className="col-span-4 p-5 md:col-span-4 text-rose-400/80">Sem Consultoria</div>
            <div className="col-span-4 flex items-center gap-2 bg-tech/10 p-5 text-tech border-l border-tech/20">
              <Sparkles className="h-4 w-4" />
              <span>Com L&amp;M Diger</span>
            </div>
          </div>

          {/* Linhas de Comparação */}
          {comparison.rows.map((row, index) => (
            <div
              key={row.process}
              className={cn(
                "grid grid-cols-12 items-center transition-colors hover:bg-white/[0.02]",
                index !== comparison.rows.length - 1 ? "border-b border-border/40" : ""
              )}
            >
              {/* Nome do Processo */}
              <div className="col-span-4 p-5 font-display text-sm font-semibold text-foreground/90 md:text-base">
                {row.process}
              </div>

              {/* Antes (Cenário Negativo) */}
              <div className="col-span-4 flex items-center gap-2.5 p-5 text-xs text-muted-foreground/80 md:text-sm">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
                  <X className="h-3.5 w-3.5" />
                </div>
                <span className="line-through decoration-rose-500/30">{row.before}</span>
              </div>

              {/* Depois (Solução L&M Diger) */}
              <div className="col-span-4 flex items-center gap-2.5 border-l border-tech/20 bg-tech/[0.04] p-5 font-medium text-foreground md:text-sm">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tech/20 text-tech">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="font-semibold text-tech-light">{row.after}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
});

Comparativo.displayName = "Comparativo";
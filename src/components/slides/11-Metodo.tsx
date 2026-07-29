import { forwardRef } from "react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { method } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

export const Metodo = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="metodo" ref={ref}>
      <div className="mx-auto w-full max-w-6xl">
        <SlideEyebrow label={method.eyebrow} className="mb-4" />
        
        <h2 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {method.title}
        </h2>

        {/* Timeline Container */}
        <div className="relative mt-12">
          {/* Linha Conectora de Fundo para Telas Médias e Grandes */}
          <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-12 bg-gradient-to-r from-tech/50 via-tech/20 to-tech/50 md:block" />

          {/* Grid de Etapas do Método */}
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {method.steps.map((step, index) => {
              return (
                <div
                  key={step.number}
                  className={cn(
                    "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-tech/30 bg-card/60 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-tech/60 hover:shadow-glow-tech"
                  )}
                >
                  {/* Glow de Fundo no Hover */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-tech/15 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div>
                    {/* Topo do Card: Badge do Passo e Conectores */}
                    <div className="mb-6 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-tech/40 bg-tech/10 font-mono text-sm font-extrabold text-tech shadow-sm transition-colors duration-300 group-hover:bg-tech group-hover:text-background">
                        {step.number}
                      </span>
                      
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                        Etapa 0{index + 1}
                      </span>
                    </div>

                    {/* Título do Passo */}
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-tech-light">
                      {step.title}
                    </h3>

                    {/* Descrição */}
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {/* Barra de Progresso no Rodapé */}
                  <div className="mt-6 border-t border-border/40 pt-4">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-gradient-tech transition-all duration-500 group-hover:w-full"
                        style={{ width: `${(index + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
});

Metodo.displayName = "Metodo";
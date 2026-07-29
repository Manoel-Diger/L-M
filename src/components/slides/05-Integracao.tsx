import { forwardRef } from "react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { integration } from "../../data/slidesContent";

export const Integracao = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="integracao" ref={ref} className="max-w-7xl">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Coluna de Texto (Lado Esquerdo) */}
        <div className="lg:col-span-5">
          <SlideEyebrow label={integration.eyebrow} className="mb-5" />
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {integration.title}
          </h2>
          <p className="mt-4 text-xl font-semibold text-gradient-tech">
            {integration.subtitle}
          </p>
          <div className="mt-6 space-y-4">
            {integration.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-balance text-base leading-relaxed text-muted-foreground/90 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Diagrama de Integração Híbrida Modernizado (Lado Direito) */}
        <div className="relative flex items-center justify-center lg:col-span-7">
          {/* Luz de Fundo Bicolor */}
          <div className="pointer-events-none absolute -left-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-finance/15 blur-[120px]" />
          <div className="pointer-events-none absolute -right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-tech/15 blur-[120px]" />

          <div className="relative grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Card Lísley - Finanças */}
            <div className="relative overflow-hidden rounded-2xl border border-finance/30 bg-card/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-finance/60 hover:shadow-[0_0_25px_rgba(var(--finance-rgb),0.15)]">
              <div className="flex items-center justify-between border-b border-finance/20 pb-3">
                <span className="font-display text-lg font-bold text-finance">
                  LÍSLEY
                </span>
                <span className="rounded-full bg-finance/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-finance border border-finance/20">
                  Finanças
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-muted-foreground/90">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-finance" />
                  Viabilidade Financeira
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-finance" />
                  Maximização de Lucro
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-finance" />
                  Gestão Estratégica
                </li>
              </ul>
            </div>

            {/* Card Manoel - Tecnologia & Dados */}
            <div className="relative overflow-hidden rounded-2xl border border-tech/30 bg-card/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-tech/60 hover:shadow-[0_0_25px_rgba(var(--tech-rgb),0.15)]">
              <div className="flex items-center justify-between border-b border-tech/20 pb-3">
                <span className="font-display text-lg font-bold text-tech">
                  MANOEL
                </span>
                <span className="rounded-full bg-tech/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-tech border border-tech/20">
                  Tecnologia
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-muted-foreground/90">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-tech" />
                  Inteligência de Dados
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-tech" />
                  Eficiência Operacional
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-tech" />
                  Sistemas & Dashboards
                </li>
              </ul>
            </div>

            {/* Núcleo Central de Integração (União da Dupla) */}
            <div className="col-span-1 sm:col-span-2 relative mt-2 rounded-xl border border-border/50 bg-background/80 p-4 text-center shadow-lg backdrop-blur-md">
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-tech/50 to-transparent" />
              <div className="flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-finance" />
                <span className="text-xs font-bold uppercase tracking-widest text-foreground">
                  Sinergia Híbrida 360°
                </span>
                <span className="h-2 w-2 rounded-full bg-tech" />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Eliminação simultânea de gargalos financeiros e operacionais
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
});

Integracao.displayName = "Integracao";
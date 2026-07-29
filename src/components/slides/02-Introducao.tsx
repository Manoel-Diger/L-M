import { forwardRef } from "react";
import { ShieldCheck, Target, Zap } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { intro } from "../../data/slidesContent";

export const Introducao = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="introducao" ref={ref} className="max-w-7xl">
      {/* Background Glows Sutis */}
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-finance/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/3 h-72 w-72 rounded-full bg-tech/10 blur-[120px]" />

      <div className="flex flex-col items-center text-center">
        {/* Eyebrow */}
        <SlideEyebrow label={intro.eyebrow} className="mb-6" />

        {/* Título Principal Impactante */}
        <h2 className="max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
          {intro.title}
        </h2>

        {/* Subtítulo / Proposta de Valor */}
        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground/90 md:text-xl">
          {intro.subtitle}
        </p>

        {/* Assinatura Executiva Dupla (Lísley & Manoel) */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/60 px-5 py-2 backdrop-blur-md shadow-lg">
          <span className="h-2 w-2 rounded-full bg-finance" />
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-finance">
            Lísley
          </span>
          <span className="text-xs font-light text-muted-foreground/50">&amp;</span>
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-tech">
            Manoel
          </span>
          <span className="h-2 w-2 rounded-full bg-tech" />
        </div>

        {/* Linha Divisória de Luz */}
        <div className="my-10 h-px w-32 bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* Grid de Diferenciais Executivos (Preenche o espaço e traz autoridade) */}
        <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/40 p-5 text-left backdrop-blur-md transition-all duration-300 hover:border-finance/30">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-finance/20 bg-finance/10 text-finance">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm font-bold text-foreground">
              Foco em Lucratividade
            </h3>
            <p className="mt-1 text-xs text-muted-foreground/80 leading-relaxed">
              Diagnóstico preciso e reestruturação para máxima eficiência financeira.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/40 p-5 text-left backdrop-blur-md transition-all duration-300 hover:border-tech/30">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-tech/20 bg-tech/10 text-tech">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm font-bold text-foreground">
              Decisões Baseadas em Dados
            </h3>
            <p className="mt-1 text-xs text-muted-foreground/80 leading-relaxed">
              Transformação de informações operacionais em visão estratégica em tempo real.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/40 p-5 text-left backdrop-blur-md transition-all duration-300 hover:border-primary/30">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-display text-sm font-bold text-foreground">
              Acompanhamento Ativo
            </h3>
            <p className="mt-1 text-xs text-muted-foreground/80 leading-relaxed">
              Atuação próxima e contínua para garantir resultados concretos na operação.
            </p>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
});

Introducao.displayName = "Introducao";
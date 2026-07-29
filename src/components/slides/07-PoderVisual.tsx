import { forwardRef } from "react";
import { TrendingUp, Activity } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { dataPower } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

// Dados estruturados com valores para exibição e tooltips
const chartData = [
  { day: "Seg", height: 38, value: "R$ 38k" },
  { day: "Ter", height: 62, value: "R$ 62k" },
  { day: "Qua", height: 45, value: "R$ 45k" },
  { day: "Qui", height: 80, value: "R$ 80k" },
  { day: "Sex", height: 55, value: "R$ 55k" },
  { day: "Sáb", height: 92, value: "R$ 92k" },
  { day: "Dom", height: 68, value: "R$ 68k" },
];

export const PoderVisual = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="poder-visual" ref={ref} className="max-w-7xl">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Conteúdo textual */}
        <div className="lg:col-span-5">
          <SlideEyebrow label={dataPower.eyebrow} className="mb-5" />
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {dataPower.title}
          </h2>
          <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
            {dataPower.paragraph}
          </p>
        </div>

        {/* Card do Painel de BI Modernizado */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-tech/30 bg-card/60 p-6 shadow-2xl backdrop-blur-xl md:p-8">
            {/* Efeito Glow de fundo */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-tech/20 blur-[110px]" />

            {/* Cabeçalho do Painel */}
            <div className="flex items-center justify-between border-b border-border/50 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  Vendas · Últimos 7 dias
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-foreground md:text-xl">
                  Desempenho Semanal
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-tech/30 bg-tech/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-tech">
                <span className="h-2 w-2 rounded-full bg-tech animate-pulse" />
                Ao Vivo
              </span>
            </div>

            {/* Resumo Financeiro Rápidos (KPIs) */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-background/60 p-4 transition-colors hover:border-tech/40">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Volume de Vendas</span>
                  <TrendingUp className="h-4 w-4 text-tech" />
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-foreground">
                  R$ 440.000
                </p>
                <span className="mt-1 inline-block text-xs font-semibold text-tech">
                  ↑ +18.4% vs. meta
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-background/60 p-4 transition-colors hover:border-finance/40">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Margem Média</span>
                  <Activity className="h-4 w-4 text-finance" />
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-foreground">
                  28.5%
                </p>
                <span className="mt-1 inline-block text-xs font-semibold text-finance">
                  Estável
                </span>
              </div>
            </div>

            {/* Área do Gráfico */}
            <div className="mt-8">
              <div className="relative flex h-56 items-end justify-between gap-3 pb-2 pt-8">
                {/* Linhas de Grade discretas ao fundo */}
                <div className="pointer-events-none absolute inset-x-0 top-8 bottom-8 flex flex-col justify-between opacity-15">
                  <div className="w-full border-b border-muted-foreground/60" />
                  <div className="w-full border-b border-muted-foreground/60" />
                  <div className="w-full border-b border-muted-foreground/60" />
                </div>

                {/* Colunas do Gráfico */}
                {chartData.map((item, index) => (
                  <div
                    key={index}
                    className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  >
                    {/* Valor numérico no topo da barra */}
                    <span className="mb-2 text-[10px] font-semibold text-muted-foreground transition-colors group-hover:text-tech">
                      {item.value}
                    </span>

                    {/* Barra refinada com gradiente */}
                    <div
                      style={{ height: `${item.height}%` }}
                      className={cn(
                        "w-full max-w-[36px] rounded-t-md bg-gradient-to-t from-tech/40 to-tech transition-all duration-300",
                        "group-hover:brightness-125 group-hover:shadow-[0_0_16px_rgba(var(--tech-rgb),0.5)]"
                      )}
                    />

                    {/* Legenda dos dias */}
                    <span className="mt-3 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
});

PoderVisual.displayName = "PoderVisual";
import { forwardRef } from "react";
import { PiggyBank, LineChart, Truck } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { Card, CardContent } from "../ui/card";
import { pillars } from "../../data/slidesContent";
import { cn } from "../../lib/utils";

const icons = { PiggyBank, LineChart, Truck };

export const Pilares = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="pilares" ref={ref}>
      <div className="mx-auto w-full max-w-6xl">
        <SlideEyebrow label="Como atuamos" className="mb-4" />
        
        <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
          Pilares de Atuação
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = icons[pillar.icon as keyof typeof icons];
            const isFinance = pillar.accent === "finance";
            const accentColorClass = isFinance ? "text-finance" : "text-tech";
            const accentBgClass = isFinance ? "bg-finance/10" : "bg-tech/10";
            const accentBorderClass = isFinance ? "border-finance/30" : "border-tech/30";

            return (
              <Card
                key={pillar.title}
                className={cn(
                  "group relative overflow-hidden border bg-card/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl backdrop-blur-sm",
                  accentBorderClass
                )}
              >
                {/* Glow de Fundo no Hover */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-[80px] opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    isFinance ? "bg-finance/20" : "bg-tech/20"
                  )}
                />

                <CardContent className="flex h-full flex-col justify-between p-7">
                  <div>
                    {/* Header do Card com Ícone */}
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl border p-2.5 transition-colors duration-300",
                          accentBgClass,
                          accentBorderClass,
                          accentColorClass
                        )}
                      >
                        {Icon && <Icon className="h-6 w-6" />}
                      </div>

                      <span
                        className={cn(
                          "text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border",
                          accentBgClass,
                          accentBorderClass,
                          accentColorClass
                        )}
                      >
                        {isFinance ? "Financeiro" : "Operacional"}
                      </span>
                    </div>

                    {/* Título do Pilar */}
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {pillar.title}
                    </h3>

                    {/* Descrição */}
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Linha Divisória de Rodapé do Card */}
                  <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-muted-foreground/80">
                    <span>Foco Estratégico</span>
                    <span className={cn("h-1.5 w-1.5 rounded-full", isFinance ? "bg-finance" : "bg-tech")} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
});

Pilares.displayName = "Pilares";
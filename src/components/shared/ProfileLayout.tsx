import { User, Award, CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface ProfileLayoutProps {
  eyebrow: string;
  name: string;
  role: string;
  bio: string;
  accent: "tech" | "finance";
  photo?: string;
  reverse?: boolean;
}

/** Layout compartilhado pelos slides de perfil dos dois sócios — mantém simetria visual entre eles. */
export function ProfileLayout({
  eyebrow,
  name,
  role,
  bio,
  accent,
  photo,
  reverse,
}: ProfileLayoutProps) {
  const isFinance = accent === "finance";
  const accentColorClass = isFinance ? "text-finance" : "text-tech";
  const accentBgClass = isFinance ? "bg-finance/10" : "bg-tech/10";
  const accentBorderClass = isFinance ? "border-finance/30" : "border-tech/30";

  // Rótulo ajustado pelo gênero/perfil
  const founderBadgeText = isFinance ? "Sócia-Fundadora" : "Sócio-Fundador";

  // Entregas e focos técnicos de atuação de cada sócio
  const highlights = isFinance
    ? [
        "Estruturação de DRE e Margem de Contribuição",
        "Análise de Rentabilidade e Gestão de Custos",
        "Planejamento Financeiro Estratégico & Predictabilidade",
      ]
    : [
        "Análise de Dados & Modelagem Dimensional em Power BI",
        "Integração & Automação do Fluxo de Dados",
        "Desenvolvimento Web Full Stack & Arquitetura de Software",
      ];

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Coluna da Foto */}
        <div
          className={cn(
            "relative flex items-center justify-center lg:col-span-5",
            reverse ? "lg:order-last" : "lg:order-first"
          )}
        >
          {/* Efeito Glow de Fundo */}
          <div
            className={cn(
              "pointer-events-none absolute h-72 w-72 rounded-full blur-[110px]",
              isFinance ? "bg-finance/20" : "bg-tech/20"
            )}
          />

          {/* Container Moldura estilo Glassmorphism */}
          <div
            className={cn(
              "relative flex flex-col w-full max-w-xs overflow-hidden rounded-3xl border p-3.5 shadow-2xl backdrop-blur-xl md:max-w-sm",
              isFinance
                ? "border-finance/30 bg-card/50 shadow-glow-finance"
                : "border-tech/30 bg-card/50 shadow-glow-tech"
            )}
          >
            {/* Moldura da Foto */}
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border/40 bg-background/50">
              {photo ? (
                <img
                  src={photo}
                  alt={name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <User
                    className={cn(
                      "h-20 w-20",
                      isFinance ? "text-finance/60" : "text-tech/60"
                    )}
                    strokeWidth={1}
                  />
                </div>
              )}
            </div>

            {/* Tag posicionada ABAIXO da foto (sem sobreposição) */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-border/60 bg-background/80 p-3 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Award className={cn("h-4 w-4", accentColorClass)} />
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  {founderBadgeText}
                </span>
              </div>
              <span
                className={cn(
                  "h-2 w-2 rounded-full animate-pulse",
                  isFinance ? "bg-finance" : "bg-tech"
                )}
              />
            </div>
          </div>
        </div>

        {/* Coluna de Biografia e Detalhes */}
        <div
          className={cn(
            "lg:col-span-7",
            reverse ? "lg:order-first" : "lg:order-last"
          )}
        >
          {/* Badge Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isFinance ? "bg-finance" : "bg-tech"
              )}
            />
            <span
              className={cn(
                "font-inter text-xs font-bold uppercase tracking-[0.2em]",
                accentColorClass
              )}
            >
              {eyebrow}
            </span>
          </div>

          <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {name}
          </h2>

          <div className="mt-3 inline-flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider",
                accentColorClass,
                accentBgClass,
                accentBorderClass
              )}
            >
              {role}
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
            {bio}
          </p>

          {/* Divisória Sutil */}
          <div className="my-6 h-px w-full bg-gradient-to-r from-border via-border/40 to-transparent" />

          {/* Lista de Foco Prático */}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground/80">
              Foco &amp; Entregas Práticas
            </p>
            <div className="space-y-2.5">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground/90"
                >
                  <CheckCircle2
                    className={cn("h-4 w-4 shrink-0", accentColorClass)}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
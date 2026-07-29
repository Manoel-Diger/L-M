import { forwardRef } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Cpu } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { brand } from "../../data/slidesContent";

export const Capa = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper
      id="capa"
      ref={ref}
      className="flex flex-col items-center justify-between py-6 text-center"
    >
      {/* Background Tech: Grid geométrico ultra sutil + Glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-tech/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-finance/15 blur-[120px]" />

      {/* Conteúdo Central */}
      <div className="my-auto flex flex-col items-center">
        {/* Badge Superior */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-tech animate-pulse" />
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
            Consultoria Financeira &amp; Inteligência de Dados
          </span>
        </motion.div>

        {/* Título Principal Corrigido */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="inline-flex items-center">
            <span className="text-gradient-tech">L</span>
            <span className="mx-1 text-2xl font-light text-muted-foreground/60 sm:text-4xl md:text-5xl">
              
            </span>
            <span className="text-gradient-tech">M</span>
          </span>{" "}
          <span className="text-foreground">DIGER</span>
          <br />
          <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
            CONSULTORIA
          </span>
        </motion.h1>

        {/* Linha Divisória */}
        <div className="my-6 h-px w-24 bg-gradient-to-r from-transparent via-tech/40 to-transparent" />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto max-w-2xl text-balance text-base text-muted-foreground/90 md:text-lg md:leading-relaxed"
        >
          {brand.tagline}
        </motion.p>

        {/* Pilares Estratégicos (Remove a sensação de vazio) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="flex items-center gap-3 rounded-xl border border-border/40 bg-card/40 p-3.5 text-left backdrop-blur-md">
            <div className="rounded-lg bg-finance/10 p-2 text-finance border border-finance/20">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Gestão Financeira</p>
              <p className="text-[11px] text-muted-foreground">Lucratividade &amp; DRE</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border/40 bg-card/40 p-3.5 text-left backdrop-blur-md">
            <div className="rounded-lg bg-tech/10 p-2 text-tech border border-tech/20">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Business Intelligence</p>
              <p className="text-[11px] text-muted-foreground">Dashboards &amp; Power BI</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border/40 bg-card/40 p-3.5 text-left backdrop-blur-md">
            <div className="rounded-lg bg-primary/10 p-2 text-primary border border-primary/20">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Sistemas Próprios</p>
              <p className="text-[11px] text-muted-foreground">Desenvolvimento Full Stack</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Indicador de Rolagem Discreto */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="flex flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/50"
      >
        <span>Role para explorar</span>
      </motion.div>
    </SlideWrapper>
  );
});

Capa.displayName = "Capa";
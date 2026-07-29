import { forwardRef } from "react";
import { Mail, Globe } from "lucide-react";
import { SlideWrapper } from "@/components/presentation/SlideWrapper";
import { Button } from "@/components/ui/button";
import { cta } from "@/data/slidesContent";

export const ContatoCTA = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="contato" ref={ref} className="text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tech/10 blur-[120px]" />

      <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">
        <span className="text-foreground">PRONTO PARA</span>{" "}
        <span className="text-gradient-tech">CRESCER?</span>
      </h2>
      <p className="mx-auto mt-5 max-w-md text-balance text-lg text-muted-foreground">
        {cta.subtitle}
      </p>

      <p className="mt-10 font-display text-sm font-semibold uppercase tracking-wide text-foreground/80">
        {cta.signature}
      </p>

      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={`mailto:${cta.email}`}
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Mail className="h-4 w-4" />
          {cta.email}
        </a>
        <span className="hidden text-border sm:inline">·</span>
        <a
          href={`https://${cta.site}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Globe className="h-4 w-4" />
          {cta.site}
        </a>
      </div>

      <Button asChild size="lg" className="mt-10">
        <a href={`mailto:${cta.email}`}>Falar com a L&amp;M Diger</a>
      </Button>
    </SlideWrapper>
  );
});
ContatoCTA.displayName = "ContatoCTA";

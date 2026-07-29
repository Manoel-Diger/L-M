import type { ReactNode, RefObject } from "react";
import { slideMeta } from "../../data/slidesContent";


interface PresentationShellProps {
  containerRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

/**
 * Container principal: rolagem vertical com scroll-snap, ocupando 100vh.
 * O header fixo contém o logo e um menu com links rápidos para navegação direta nos slides.
 */
export function PresentationShell({ containerRef, children }: PresentationShellProps) {
  const scrollToSlide = (slideId: string) => {
    if (!containerRef.current) return;
    const targetElement = containerRef.current.querySelector(`#${slideId}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Selecionando os principais pontos para o menu do topo não ficar poluído
  const mainNavItems = slideMeta.filter((item) =>
    ["capa", "lisley", "manoel", "resultados", "comparativo", "metodo", "projetos-reais", "contato"].includes(item.id)
  );

  return (
    <div className="relative h-screen w-full bg-hero overflow-hidden">
      {/* Header Fixo com Logo e Menu de Navegação */}
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-4 backdrop-blur-md bg-background/40 border-b border-border/20 md:px-10">
        {/* Marca */}
        <div className="flex items-center">
          <span className="font-display text-sm font-semibold tracking-wide text-foreground/90">
            L&amp;M <span className="text-gradient-tech">Diger</span>
          </span>
        </div>

        {/* Menu com Links Dinâmicos */}
        <nav className="hidden items-center gap-1 sm:flex md:gap-2">
          {mainNavItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(item.id)}
              className="rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:bg-white/10 hover:text-foreground active:scale-95"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Container Principal dos Slides */}
      <div
        ref={containerRef}
        className="no-scrollbar h-screen w-full snap-y snap-mandatory overflow-y-scroll scroll-smooth pt-12"
      >
        {children}
      </div>
    </div>
  );
} 
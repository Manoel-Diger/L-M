import { PresentationShell } from "@/components/presentation/PresentationShell";
import { SlideProgressDots } from "@/components/presentation/SlideProgressDots";
import { SlideArrows } from "@/components/presentation/SlideArrows";
import { useSlideNavigation } from "@/hooks/useSlideNavigation";
import { slideMeta } from "@/data/slidesContent";

import { Capa } from "@/components/slides/01-Capa";
import { Introducao } from "@/components/slides/02-Introducao";
import { PerfilLisley } from "@/components/slides/03-PerfilLisley";
import { PerfilManoel } from "@/components/slides/04-PerfilManoel";
import { Integracao } from "@/components/slides/05-Integracao";
import { Pilares } from "@/components/slides/06-Pilares";
import { PoderVisual } from "@/components/slides/07-PoderVisual";
import { Controladoria } from "@/components/slides/08-Controladoria";
import { Resultados } from "@/components/slides/09-Resultados";
import { Comparativo } from "@/components/slides/10-Comparativo";
import { Metodo } from "@/components/slides/11-Metodo";
import { ProjetosReais } from "@/components/slides/12-ProjetosReais";
import { ContatoCTA } from "@/components/slides/13-ContatoCTA";

const slideComponents = [
  Capa,
  Introducao,
  PerfilLisley,
  PerfilManoel,
  Integracao,
  Pilares,
  PoderVisual,
  Controladoria,
  Resultados,
  Comparativo,
  Metodo,
  ProjetosReais,
  ContatoCTA,
];

function App() {
  const { containerRef, registerSlide, activeIndex, goTo, next, prev } = useSlideNavigation({
    count: slideComponents.length,
  });

  return (
    <>
      <PresentationShell containerRef={containerRef}>
        {slideComponents.map((SlideComponent, index) => (
          <SlideComponent key={slideMeta[index].id} ref={registerSlide(index)} />
        ))}
      </PresentationShell>

      <SlideProgressDots activeIndex={activeIndex} onSelect={goTo} />
      <SlideArrows
        onPrev={prev}
        onNext={next}
        canGoPrev={activeIndex > 0}
        canGoNext={activeIndex < slideComponents.length - 1}
      />
    </>
  );
}

export default App;

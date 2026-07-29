import { forwardRef } from "react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { ProfileLayout } from "../shared/ProfileLayout";
import { partners } from "../../data/slidesContent";

export const PerfilLisley = forwardRef<HTMLElement>((_, ref) => {
  const { lisley } = partners;

  // Texto definitivo, sóbrio e alinhado ao padrão executivo da empresa.
  const bioLisley =
    "Bacharel em Ciências Contábeis com MBA em Controladoria e Gestão Comercial. Solida atuação em gestão financeira, controladoria e planejamento estratégico, focada na estruturação das informações contábeis, análise de rentabilidade e suporte a decisões para a sustentabilidade e o crescimento dos negócios.";

  return (
    <SlideWrapper id="lisley" ref={ref}>
      <ProfileLayout
        eyebrow="Sócia-Fundadora"
        name={lisley.name}
        role={lisley.role}
        bio={bioLisley}
        accent={lisley.accent}
        photo={lisley.photo}
      />
    </SlideWrapper>
  );
});

PerfilLisley.displayName = "PerfilLisley";  
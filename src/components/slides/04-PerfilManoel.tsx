import { forwardRef } from "react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { ProfileLayout } from "../shared/ProfileLayout";
import { partners } from "../../data/slidesContent";

export const PerfilManoel = forwardRef<HTMLElement>((_, ref) => {
  const { manoel } = partners;
  return (
    <SlideWrapper id="manoel" ref={ref}>
      <ProfileLayout
        eyebrow="Sócio-Fundador"
        name={manoel.name}
        role={manoel.role}
        bio="Atuação estratégica em Logística, Operações, Engenharia de Dados, Business Intelligence e Desenvolvimento Full Stack, unindo visão de negócios e tecnologia para transformar dados em vantagem competitiva. Experiência na integração e modelagem de dados, desenvolvimento de dashboards gerenciais no Power BI e criação de sistemas web sob medida, promovendo a automação de processos, a visibilidade operacional em tempo real e o suporte à tomada de decisões orientadas por dados."
        accent={manoel.accent}
        photo={manoel.photo}
        reverse
      />
    </SlideWrapper>
  );
});

PerfilManoel.displayName = "PerfilManoel";
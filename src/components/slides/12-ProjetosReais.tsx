import { forwardRef } from "react";
import { BarChart3, ExternalLink, Code2 } from "lucide-react";
import { SlideWrapper } from "../presentation/SlideWrapper";
import { SlideEyebrow } from "../shared/SlideEyebrow";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { realProjects } from "../../data/slidesContent";

interface ProjectItem {
  title: string;
  description: string;
  tag: string;
  accent?: "tech" | "finance" | string;
  type?: "dashboard" | "app" | string;
  iframeUrl?: string;
  vercelUrl?: string;
  githubUrl?: string;
  url?: string;
}

export const ProjetosReais = forwardRef<HTMLElement>((_, ref) => {
  return (
    <SlideWrapper id="projetos-reais" ref={ref} className="max-w-6xl pb-8">
      <SlideEyebrow label={realProjects.eyebrow} className="mb-4" />
      <h2 className="max-w-2xl text-balance font-display text-4xl font-bold md:text-5xl">
        {realProjects.title}
      </h2>
      <p className="mt-3 max-w-xl text-balance text-sm text-muted-foreground md:text-base">
        {realProjects.subtitle}
      </p>

      {/* Grid com min-h flexível para evitar corte de conteúdo */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(realProjects.projects as ProjectItem[]).map((project) => {
          const isTech = project.accent === "tech" || project.type === "app";
          const targetUrl =
            project.iframeUrl || project.vercelUrl || project.url;
          
          // O botão de aplicação só existe se houver uma URL live real
          const hasLiveUrl = Boolean(targetUrl);
          const buttonLabel = "Acessar Aplicação";

          return (
            <Card
              key={project.title}
              className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <CardContent className="flex h-full flex-col justify-between p-6">
                {/* Conteúdo Superior */}
                <div className="flex flex-1 flex-col justify-start">
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isTech ? "bg-tech/10 text-tech" : "bg-finance/10 text-finance"
                      }`}
                    >
                      {isTech ? (
                        <Code2 className="h-5 w-5" strokeWidth={1.75} />
                      ) : (
                        <BarChart3 className="h-5 w-5" strokeWidth={1.75} />
                      )}
                    </div>

                    <Badge variant={project.accent as any} className="text-[10px] font-bold uppercase tracking-wider">
                      {project.tag}
                    </Badge>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug text-foreground">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {/* Seção de Botões Fixada na Base do Card */}
                <div className="mt-6 flex flex-col gap-2 border-t border-border/50 pt-4">
                  {/* Exibe o botão "Acessar Aplicação" APENAS se houver link válido */}
                  {hasLiveUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs font-semibold gap-2 border-border/80 transition-all hover:bg-foreground hover:text-background"
                      asChild
                    >
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {buttonLabel}
                      </a>
                    </Button>
                  )}

                  {/* Botão para acessar o repositório no GitHub */}
                  {project.githubUrl && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-xs gap-2 text-muted-foreground hover:text-foreground"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Ver no GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SlideWrapper>
  );
});

ProjetosReais.displayName = "ProjetosReais";
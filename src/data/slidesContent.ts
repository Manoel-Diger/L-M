/**
 * Conteúdo de todos os slides da apresentação L&M Diger Consultoria.
 * Centralizado aqui para que qualquer revisão de texto não exija tocar em JSX.
 * Conteúdo original preservado do PowerPoint "L&M Diger Consultoria - Portfólio Estratégico".
 */

export const brand = {
  name: "L&M Diger Consultoria",
  tagline: "Estratégia Financeira, Inteligência de Dados e Eficiência Operacional.",
  email: "contato@lmdigerconsultoria.com.br",
  site: "www.lmdigerconsultoria.com.br",
};

export const intro = {
  eyebrow: "Quem somos",
  title: "Os Estrategistas por Trás do Seu Sucesso",
  subtitle: "Uma parceria de vida e profissão focada em resultados reais.",
};

export const partners = {
  lisley: {
    name: "Lísley Diger",
    role: "Expert em Controladoria",
    accent: "finance" as const,
    bio: "Bacharel em Ciências Contábeis com MBA em Controladoria e Gestão Comercial. Especialista em estruturar a saúde financeira de empresas, transformando números brutos em estratégias de rentabilidade e crescimento comercial previsível.",
    photo: "./images/lisley-diger.png",
  },
  manoel: {
    name: "Manoel Diger",
    role: "Mestre em Dados e Logística",
    accent: "tech" as const,
    bio: "Especialista em Logística com profundo domínio em Power BI e desenvolvimento de softwares customizados. Sua missão é garantir a fluidez operacional e a visibilidade de dados em tempo real para decisões sem margem de erro.",
    photo: "./images/manoel-diger.png",
  },
};

export const integration = {
  eyebrow: "O diferencial da dupla",
  title: "A Força da Integração",
  subtitle: "Visão 360° do Negócio",
  paragraphs: [
    "Enquanto a Lísley foca na viabilidade financeira e lucro, o Manoel garante que a operação seja eficiente e orientada por dados.",
    "Juntos, oferecemos uma consultoria híbrida que elimina gargalos financeiros e operacionais simultaneamente.",
  ],
};

export const pillars = [
  {
    title: "Finanças",
    accent: "finance" as const,
    description: "Controladoria rigorosa, gestão de caixa e DRE para lucros reais.",
    icon: "PiggyBank",
  },
  {
    title: "Inteligência",
    accent: "tech" as const,
    description: "Dashboards dinâmicos em Power BI para monitoramento 24/7.",
    icon: "LineChart",
  },
  {
    title: "Logística",
    accent: "tech" as const,
    description: "Otimização de processos e redução de custos de supply chain.",
    icon: "Truck",
  },
];

export const dataPower = {
  eyebrow: "Decisões com Dados",
  title: "Poder Visual",
  paragraph:
    "Transformamos milhares de linhas de planilhas complexas em painéis visuais intuitivos. Visualize seu lucro, vendas e estoque em segundos e tome a decisão correta com segurança absoluta.",
};

export const controladoria = {
  eyebrow: "Frente financeira",
  title: "Controladoria e Gestão Comercial",
  items: [
    { title: "Diagnóstico de Saúde Financeira e Fluxo de Caixa", icon: "Stethoscope" },
    { title: "Estruturação de Estratégias de Precificação", icon: "Tags" },
    { title: "Análise de Margem de Contribuição e ROI", icon: "PieChart" },
    { title: "Plano de Metas para Equipes Comerciais", icon: "Target" },
  ],
};

export const results = {
  eyebrow: "Prova em números",
  title: "Resultados Mensuráveis",
  stats: [
    { value: 25, suffix: "%", label: "Redução de Custos", accent: "finance" as const },
    { value: 100, suffix: "%", label: "Dados Confiáveis", accent: "tech" as const },
  ],
};

export const comparison = {
  eyebrow: "O antes e o depois",
  title: "A Transformação L&M Diger",
  rows: [
    { process: "Tomada de Decisão", before: "Baseada em Intuição", after: "Baseada em Dados (BI)" },
    { process: "Gestão Financeira", before: "Planilhas Isoladas", after: "Controladoria Integrada" },
    { process: "Operação Logística", before: "Gargalos Desconhecidos", after: "Fluxo Totalmente Otimizado" },
  ],
};

export const method = {
  eyebrow: "Como trabalhamos",
  title: "Nosso Método de Trabalho",
  steps: [
    { number: "01", title: "Diagnóstico", description: "Análise profunda das finanças e processos." },
    { number: "02", title: "Planejamento", description: "Desenho da nova estrutura de gestão." },
    { number: "03", title: "Automação", description: "Implementação de Softwares e Power BI." },
    { number: "04", title: "Evolução", description: "Acompanhamento e expansão de resultados." },
  ],
};

/**
 * Seção de projetos reais atualizada com links dos Dashboards, Vercel e GitHub.
 */
export const realProjects = {
  eyebrow: "Prova técnica",
  title: "Projetos Reais em Produção",
  subtitle:
    "Os mesmos dashboards e sistemas que sustentam nosso método de trabalho — não são mockups, são ferramentas em uso.",
  projects: [
    {
      title: "Análise de Transporte",
      description: "Análise completa das operações de transporte, controle de entregas, custos e gestão de frete por transportadora.",
      tag: "Microsoft Power BI",
      accent: "tech" as const,
      type: "dashboard" as const,
      iframeUrl: "https://app.powerbi.com/view?r=eyJrIjoiYmVlMjYwNGUtMjQyMC00YWRmLTliY2EtMTk5MmQ3ODk2ZDVlIiwidCI6IjAxOTZiNzIwLTk5MzMtNGI1Yi1iNzRiLTljMDU0YjFkNGI2YSJ9",
    },
    {
      title: "Análise de Performance Financeira (DRE)",
      description: "Análise de Receitas, Custos e Lucratividade em um único painel executivo.",
      tag: "Microsoft Power BI",
      accent: "finance" as const,
      type: "dashboard" as const,
      iframeUrl: "https://app.powerbi.com/view?r=eyJrIjoiYzRmZDM2ODUtZGNhOC00NGU1LTljYzQtOWI4YzA2N2E4NzRhIiwidCI6IjAxOTZiNzIwLTk5MzMtNGI1Yi1iNzRiLTljMDU0YjFkNGI2YSJ9",
    },
    {
      title: "Análise da Satisfação do Cliente",
      description: "Análise da Satisfação do Cliente e Feedback para identificar oportunidades de melhoria.",
      tag: "Microsoft Power BI",
      accent: "tech" as const,
      type: "dashboard" as const,
      iframeUrl: "https://app.powerbi.com/view?r=eyJrIjoiMzVhMTY4ZDUtYzQxMC00NzlkLWJmZmItZmZjZTMwZGJhNDY2IiwidCI6IjAxOTZiNzIwLTk5MzMtNGI1Yi1iNzRiLTljMDU0YjFkNGI2YSJ9",
    },
    {
      title: "Dashboard de RH em Power BI",
      description: "Análise do perfil de colaboradores, custos de salários e distribuição por cargo e setor.",
      tag: "Microsoft Power BI",
      accent: "finance" as const,
      type: "dashboard" as const,
      iframeUrl: "https://app.powerbi.com/view?r=eyJrIjoiZWFiMTEzZDUtOGQxNi00NzY3LWFlMzUtOGVlMzBhNzE2YWIzIiwidCI6IjAxOTZiNzIwLTk5MzMtNGI1Yi1iNzRiLTljMDU0YjFkNGI2YSJ9",
    },
    {
      title: "Gestão de Frota",
      description: "Sistema completo de gestão de frotas, com dashboard dinâmico e módulos para cadastro de veículos, motoristas, manutenções e relatórios.",
      tag: "React · TypeScript · Tailwind",
      accent: "tech" as const,
      type: "app" as const,
      vercelUrl: "https://gestao-frota-chi.vercel.app/",
      githubUrl: "https://github.com/Manoel-Diger/gestao-frota/",
    },
    {
      title: "Loja Virtual Mdpizza (Full Stack)",
      description: "Plataforma completa de e-commerce com carrinho de compras, sistema de pedidos e gerenciamento de banco de dados.",
      tag: "Full Stack",
      accent: "tech" as const,
      type: "github" as const,
      githubUrl: "https://github.com/Manoel-Diger/Mdpizza.git",
    },
  ],
};

export const cta = {
  title: "Pronto Para Crescer?",
  subtitle: "Ajude seu negócio a alcançar resultados extraordinários.",
  signature: "Lísley & Manoel Diger",
  email: brand.email,
  site: brand.site,
};

export const slideMeta = [
  { id: "capa", label: "Capa" },
  { id: "introducao", label: "Introdução" },
  { id: "lisley", label: "Lísley Diger" },
  { id: "manoel", label: "Manoel Diger" },
  { id: "integracao", label: "Integração" },
  { id: "pilares", label: "Pilares" },
  { id: "poder-visual", label: "Poder Visual" },
  { id: "controladoria", label: "Controladoria" },
  { id: "resultados", label: "Resultados" },
  { id: "comparativo", label: "Comparativo" },
  { id: "metodo", label: "Método" },
  { id: "projetos-reais", label: "Projetos Reais" },
  { id: "contato", label: "Contato" },
] as const;
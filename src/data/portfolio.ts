export type ProjectCategory = 'IA & Dados' | 'Full Stack' | 'Front-end';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tagLabel: string;
  summary: string;
  problemSolved: string;
  architecture: string[];
  stack: string[];
  repoUrl: string;
}

export interface TrajectoryItem {
  id: string;
  index: string;
  type: 'Experiência' | 'Formação';
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  details: string[];
  focusTags: string[];
}

export interface StackGroup {
  id: string;
  index: string;
  area: 'Front-end' | 'Back-end & Dados' | 'IA & Python' | 'Ferramentas';
  description: string;
  technologies: {
    name: string;
    relatedProjectIds: string[];
  }[];
}

export const PROFILE = {
  name: 'Ana Beatriz Marques',
  shortName: 'Ana Marques',
  role: 'Desenvolvedora Full Stack Júnior & Residente em Inteligência Artificial',
  location: 'Brasília, DF — Brasil',
  availabilityBadge: 'Brasília, DF • Aberta a oportunidades',
  summary:
    'Formada em Análise e Desenvolvimento de Sistemas (UCB). Construí minha base no desenvolvimento de software e hoje atuo na Residência Tecnológica em IA da UnB em parceria com o Instituto de Pesquisas ELDORADO, conectando engenharia de software ponta a ponta com agentes de IA, Machine Learning e análise de dados.',
  contacts: {
    email: 'ana.marques37@outlook.com',
    linkedin: 'https://www.linkedin.com/in/ana-beatriz-marques-9a7122323',
    github: 'https://github.com/AnaMarques37',
  },
} as const;

export const TRAJECTORY: TrajectoryItem[] = [
  {
    id: 'eldorado-unb',
    index: '01',
    type: 'Experiência',
    role: 'Residente em Inteligência Artificial',
    organization: 'Instituto de Pesquisas ELDORADO / UnB',
    period: 'ago. 2026 – atual',
    location: 'Brasília, DF',
    summary:
      'Foco em IA aplicada, agentes de IA, Machine Learning e projetos multidisciplinares.',
    details: [
      'Desenvolvimento de sistemas baseados em agentes de IA e fluxos de recuperação de informação (RAG).',
      'Aplicação de modelos de Machine Learning e análise de dados em problemas reais junto a equipes multidisciplinares.',
      'Integração entre protótipos em Python e interfaces web utilizáveis de ponta a ponta.',
    ],
    focusTags: ['Agentes de IA', 'Machine Learning', 'IA Aplicada', 'Python'],
  },
  {
    id: 'programadores-futuro',
    index: '02',
    type: 'Experiência',
    role: 'Instrutora de TI',
    organization: 'Programa Programadores de Futuro',
    period: 'dez. 2025 – atual',
    location: 'Brasília, DF',
    summary:
      'Ensino de desenvolvimento web, design de sistemas e sistemas de informação.',
    details: [
      'Acompanhamento técnico de estudantes na construção de fundamentos de lógica, HTML, CSS, JavaScript e arquitetura web.',
      'Condução de aulas práticas sobre design de sistemas, modelagem e boas práticas de engenharia de software.',
      'Revisão de código e orientação em projetos aplicados para consolidação da base técnica.',
    ],
    focusTags: ['Desenvolvimento Web', 'Design de Sistemas', 'Sistemas de Informação', 'Mentoria'],
  },
  {
    id: 'ucb-ads',
    index: '03',
    type: 'Formação',
    role: 'Tecnóloga em Análise e Desenvolvimento de Sistemas',
    organization: 'Universidade Católica de Brasília (UCB)',
    period: 'fev. 2024 – jul. 2026',
    location: 'Brasília, DF',
    summary:
      'Formação superior voltada para engenharia de software, banco de dados, arquitetura de aplicações e desenvolvimento full stack.',
    details: [
      'Base sólida em programação orientada a objetos, estruturas de dados, modelagem relacional e desenvolvimento web.',
      'Construção de aplicações completas integrando front-end, APIs REST e bancos de dados relacionais.',
      'Participação em projetos práticos conectando requisitos de negócio à implementação técnica.',
    ],
    focusTags: ['Engenharia de Software', 'Banco de Dados', 'Full Stack', 'Arquitetura'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dossie',
    index: '01',
    title: 'Dossie',
    subtitle: 'Sistema multiagente de análise de evidências',
    category: 'IA & Dados',
    tagLabel: 'IA Aplicada',
    summary:
      'Sistema multiagente para avaliar a confiabilidade de notícias e textos, gerando um dossiê de evidências sem substituir o pensamento crítico humano.',
    problemSolved:
      'Diante da circulação rápida de textos e notícias sem verificação clara de fontes, o projeto organiza a checagem em etapas auditáveis: em vez de dar um veredito opaco, entrega um dossiê estruturado com evidências para apoiar a decisão humana.',
    architecture: [
      'Orquestração de múltiplos agentes especializados em LangGraph para decompor afirmações, buscar contexto e cruzar evidências.',
      'Armazenamento e recuperação vetorial com ChromaDB para consulta semântica de documentos e referências.',
      'Interface interativa em Streamlit para submissão de textos e leitura transparente do dossiê gerado.',
    ],
    stack: ['Python', 'LangGraph', 'Streamlit', 'ChromaDB'],
    repoUrl: 'https://github.com/eduarda-ogomes/Dossie',
  },
  {
    id: 'rede-lilas',
    index: '02',
    title: 'Challenge2_QualidadeDeVida / Rede Lilás',
    subtitle: 'Acolhimento e avaliação de risco com RAG no DF',
    category: 'IA & Dados',
    tagLabel: 'IA & Impacto Social',
    summary:
      'Plataforma de apoio a mulheres em situação de risco ou violência doméstica no DF com avaliação de risco e encaminhamento para serviços de acolhimento.',
    problemSolved:
      'Facilita o acesso rápido e orientado a informações sobre a rede de proteção no Distrito Federal, traduzindo relatos e necessidades em triagem de risco e direcionamento objetivo para serviços públicos de acolhimento.',
    architecture: [
      'API em FastAPI responsável pelo fluxo de avaliação de risco e comunicação com o módulo de busca contextual.',
      'Pipeline RAG (Retrieval-Augmented Generation) para recuperar informações verificadas sobre serviços de atendimento no DF.',
      'Interface web em HTML focada em clareza, acessibilidade e leitura direta em situações sensíveis.',
    ],
    stack: ['Python', 'FastAPI', 'RAG', 'HTML'],
    repoUrl: 'https://github.com/RedeLilas/Challenge2_QualidadeDeVida',
  },
  {
    id: 'biblioteca',
    index: '03',
    title: 'Biblioteca',
    subtitle: 'Sistema completo de gerenciamento de acervo',
    category: 'Full Stack',
    tagLabel: 'Full Stack',
    summary:
      'Sistema completo de gerenciamento de biblioteca com front-end e back-end.',
    problemSolved:
      'Centraliza o controle de acervo, cadastros e fluxos operacionais de uma biblioteca em uma aplicação web única, eliminando controles manuais dispersos e garantindo persistência consistente dos registros.',
    architecture: [
      'Servidor HTTP e rotas REST construídos em Node.js com Express para operações de CRUD e regras de negócio.',
      'Persistência relacional estruturada em MySQL para integridade entre livros, usuários e movimentações.',
      'Camada de interface em JavaScript conectada diretamente aos endpoints da API.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'JavaScript'],
    repoUrl: 'https://github.com/AnaMarques37/Biblioteca',
  },
  {
    id: 'greenlife-market',
    index: '04',
    title: 'GreenLife-Market',
    subtitle: 'E-commerce e catálogo de produtos veganos',
    category: 'Front-end',
    tagLabel: 'Front-end',
    summary:
      'Loja virtual e catálogo de produtos veganos e suplementos.',
    problemSolved:
      'Estrutura uma vitrine digital clara e organizada para navegação por categorias de produtos veganos e suplementos, priorizando hierarquia visual e apresentação direta dos itens.',
    architecture: [
      'Marcação semântica em HTML5 para organização de seções, vitrines e cards de produtos.',
      'Estilização responsiva e controle de layout construídos diretamente em CSS puro.',
    ],
    stack: ['HTML', 'CSS'],
    repoUrl: 'https://github.com/AnaMarques37/GreenLife-Market',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'frontend',
    index: '01',
    area: 'Front-end',
    description: 'Estruturação semântica, estilização responsiva e interfaces interativas.',
    technologies: [
      { name: 'HTML', relatedProjectIds: ['rede-lilas', 'greenlife-market', 'biblioteca'] },
      { name: 'CSS', relatedProjectIds: ['greenlife-market', 'biblioteca'] },
      { name: 'JavaScript', relatedProjectIds: ['biblioteca'] },
      { name: 'Streamlit', relatedProjectIds: ['dossie'] },
    ],
  },
  {
    id: 'backend-dados',
    index: '02',
    area: 'Back-end & Dados',
    description: 'APIs REST, persistência relacional e vetorial para aplicações completas.',
    technologies: [
      { name: 'Node.js', relatedProjectIds: ['biblioteca'] },
      { name: 'Express', relatedProjectIds: ['biblioteca'] },
      { name: 'FastAPI', relatedProjectIds: ['rede-lilas'] },
      { name: 'MySQL', relatedProjectIds: ['biblioteca'] },
      { name: 'ChromaDB', relatedProjectIds: ['dossie'] },
    ],
  },
  {
    id: 'ia-python',
    index: '03',
    area: 'IA & Python',
    description: 'Orquestração de agentes, RAG e fluxos aplicados de inteligência artificial.',
    technologies: [
      { name: 'Python', relatedProjectIds: ['dossie', 'rede-lilas'] },
      { name: 'LangGraph', relatedProjectIds: ['dossie'] },
      { name: 'RAG', relatedProjectIds: ['rede-lilas'] },
    ],
  },
  {
    id: 'ferramentas',
    index: '04',
    area: 'Ferramentas',
    description: 'Versionamento, colaboração em equipe e organização de código.',
    technologies: [
      { name: 'Git & GitHub', relatedProjectIds: ['dossie', 'rede-lilas', 'biblioteca', 'greenlife-market'] },
      { name: 'APIs REST', relatedProjectIds: ['biblioteca', 'rede-lilas'] },
      { name: 'Arquitetura Multiagente', relatedProjectIds: ['dossie'] },
    ],
  },
];

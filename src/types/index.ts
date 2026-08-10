export type ProjectStatus = 'concluido' | 'em-desenvolvimento' | 'prototipo';

export type ProjectCategory =
  | 'Java'
  | 'Spring Boot'
  | 'Node.js'
  | 'Python'
  | 'Front-end'
  | 'Automação'
  | 'IIoT'
  | 'Acadêmico';

/** Ilustração gerada em SVG usada quando o projeto ainda não tem print próprio. */
export type ProjectVisual = 'fluxo-industrial' | 'terminal' | 'navegador' | 'formulario' | 'tabela';

export interface CaseStudy {
  overview: string;
  context: string;
  problem: string;
  objective: string;
  solution: string;
  features: string[];
  /** Etapas do fluxo/arquitetura, renderizadas como uma trilha de sinal. */
  flow: string[];
  role: string;
  decisions: { title: string; detail: string }[];
  challenges: { challenge: string; solution: string }[];
  results: string[];
  learnings: string[];
  nextSteps: string[];
}

export interface Project {
  id: string;
  name: string;
  /** Uma linha: o que o projeto é. */
  summary: string;
  problem: string;
  solution: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  tech: string[];
  visual: ProjectVisual;
  /** Caminho opcional de um print em /public. Se não carregar, cai no visual gerado. */
  image?: string;
  imageAlt?: string;
  links: { demo?: string; code?: string };
  /** true = o card exibe um aviso de conteúdo a ser preenchido pelo candidato. */
  draft?: boolean;
  caseStudy: CaseStudy;
}

export type SkillLevel = 'projeto' | 'aprendendo' | 'complementar';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  context: string;
  responsibilities: string[];
  transferable?: string[];
}

export interface EducationItem {
  id: string;
  course: string;
  institution: string;
  period: string;
  status: 'em-andamento' | 'concluido';
  highlights: string[];
}

export interface Repo {
  name: string;
  description: string;
  tech: string[];
  status: string;
  code: string;
  demo?: string;
}

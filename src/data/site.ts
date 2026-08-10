/* -------------------------------------------------------------------------
   DADOS PESSOAIS
   Este é o único arquivo que precisa ser editado para publicar o portfólio.
   Tudo que começa com "INSERIR_" aparece marcado em amarelo na página,
   como lembrete visual de que ainda falta preencher.
------------------------------------------------------------------------- */

export const PLACEHOLDER_PREFIX = 'INSERIR_';

export const isPlaceholder = (value?: string): boolean =>
  !value || value.startsWith(PLACEHOLDER_PREFIX);

export const site = {
  name: 'Felipe Santos',
  headline: 'Desenvolvedor Back-end em formação',
  subheadline: 'Java, Spring Boot, Node.js e Python | Automação Industrial e IIoT',
  availability: 'Disponível para estágio ou vaga júnior',
  location: 'Região de Araraquara, São Paulo',

  intro:
    'Estudante de Engenharia de Software na FIAP, com formação técnica pelo SENAI e experiência profissional em elétrica e automação industrial. Desenvolvo aplicações back-end com Java, Spring Boot, Node.js, Python e bancos de dados, e uso a vivência de chão de fábrica para conectar software, automação e problemas reais de produção.',

  differentiator: 'Software + experiência industrial + capacidade de resolver problemas reais.',

  // ---- Contato -----------------------------------------------------------
  email: 'INSERIR_EMAIL_PROFISSIONAL',
  phone: 'INSERIR_TELEFONE', // opcional: se ficar como placeholder, não aparece na página
  linkedin: 'INSERIR_LINK_DO_LINKEDIN',
  github: 'INSERIR_LINK_DO_GITHUB',
  githubUser: 'INSERIR_USUARIO_DO_GITHUB', // só o usuário, sem URL. Usado na integração com a API.

  // ---- Arquivos ----------------------------------------------------------
  resumePath: '/Felipe_Santos_Curriculo.pdf',
  photo: '', // ex.: '/foto-felipe.jpg'. Vazio = usa o monograma desenhado.

  // ---- Formação (campos editáveis) --------------------------------------
  currentTerm: 'INSERIR_SEMESTRE_ATUAL', // ex.: '2º semestre'
  expectedGraduation: '2029',

  // ---- SEO ---------------------------------------------------------------
  siteUrl: 'INSERIR_URL_DO_SITE', // ex.: 'https://felipesantos.vercel.app'
} as const;

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
] as const;

export const highlights = [
  { label: 'Engenharia de Software', value: 'FIAP · em andamento' },
  { label: 'Técnico SENAI', value: 'Eletroeletrônica · concluído' },
  { label: 'Experiência industrial', value: 'Elétrica e automação' },
  { label: 'Objetivo', value: 'Estágio ou vaga júnior' },
];

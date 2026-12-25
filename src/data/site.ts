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
    'Estudante de Engenharia de Software na FIAP e técnico em Automação Industrial, com experiência profissional em elétrica e automação na indústria. Desenvolvo aplicações back-end com Java, Spring Boot, Node.js, Python e bancos de dados, e uso a vivência de chão de fábrica para conectar software, automação e problemas reais de produção.',

  differentiator: 'Software + experiência industrial + capacidade de resolver problemas reais.',

  // ---- Contato -----------------------------------------------------------
  email: 'fs304570@gmail.com',
  phone: 'INSERIR_TELEFONE', // opcional: se ficar como placeholder, não aparece na página
  linkedin: 'https://www.linkedin.com/in/felipe-santos-devv/',
  github: 'https://github.com/felipe-santos-dev',
  // Vazio = usa a lista de repos.ts, com descrição própria. Preencha com o usuário (sem URL)
  // para listar os repositórios direto da API do GitHub.
  githubUser: '',

  // ---- Arquivos ----------------------------------------------------------
  // Vazio = o botão de currículo não aparece. Quando o PDF real estiver em public/, use:
  // `${import.meta.env.BASE_URL}Felipe_Santos_Curriculo.pdf`
  resumePath: '',
  photo: '', // ex.: '/foto-felipe.jpg'. Vazio = usa o monograma desenhado.

  // ---- Formação (campos editáveis) --------------------------------------
  expectedGraduation: '2029',

  // ---- SEO ---------------------------------------------------------------
  siteUrl: 'https://felipe-santos-dev.github.io/meu-portifolio/',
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
  { label: 'Técnico', value: 'Automação Industrial · concluído' },
  { label: 'Experiência industrial', value: 'Elétrica e automação' },
  { label: 'Objetivo', value: 'Estágio ou vaga júnior' },
];

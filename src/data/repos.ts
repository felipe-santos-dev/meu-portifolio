import type { Repo } from '@/types';

/* -------------------------------------------------------------------------
   REPOSITÓRIOS (lista local)
   Usada quando a API do GitHub não responde ou quando o usuário ainda não
   foi configurado em site.ts. A página nunca depende da API externa.
------------------------------------------------------------------------- */

export const repos: Repo[] = [
  {
    name: 'vagaradar',
    description: 'Agente em Node.js que busca, pontua e notifica vagas de estágio e júnior.',
    tech: ['Node.js', 'GitHub Actions'],
    status: 'Concluído',
    code: 'INSERIR_LINK_DO_REPOSITORIO',
  },
  {
    name: 'api-spring-boot',
    description: 'API REST em camadas com Java e Spring Boot, validação e documentação OpenAPI.',
    tech: ['Java', 'Spring Boot'],
    status: 'Em desenvolvimento',
    code: 'INSERIR_LINK_DO_REPOSITORIO',
  },
  {
    name: 'apr-digital',
    description: 'Protótipo de Análise Preliminar de Risco digital, pensado para uso em campo.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'Protótipo',
    code: 'INSERIR_LINK_DO_REPOSITORIO',
  },
  {
    name: 'bolao-da-copa',
    description: 'Bolão com apuração automática de pontos e classificação em tempo real.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'Concluído',
    code: 'INSERIR_LINK_DO_REPOSITORIO',
  },
];

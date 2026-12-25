import type { Repo } from '@/types';

/* -------------------------------------------------------------------------
   REPOSITÓRIOS (lista local)
   É a lista exibida enquanto "githubUser" estiver vazio em site.ts, e também
   a reserva para quando a API do GitHub não responde.
   Só entra aqui o que já está público.
------------------------------------------------------------------------- */

export const repos: Repo[] = [
  {
    name: 'PaperTwin',
    description:
      'Gêmeo digital web de uma máquina de papel, com simulador de processo, API em Node.js e cena 3D.',
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Three.js'],
    status: 'Em desenvolvimento',
    code: 'https://github.com/felipe-santos-dev/PaperTwin',
    demo: 'https://felipe-santos-dev.github.io/PaperTwin/#maquina',
  },
  {
    name: 'ElevOS',
    description:
      'Apoio ao diagnóstico de falhas em elevadores sem sensores, com motor de regras em Python e JavaScript.',
    tech: ['React', 'JavaScript', 'Python'],
    status: 'Concluído',
    code: 'https://github.com/felipe-santos-dev/ElevOS',
    demo: 'https://felipe-santos-dev.github.io/ElevOS/',
  },
  {
    name: 'meu-portifolio',
    description: 'O código desta página, publicado automaticamente pelo GitHub Actions.',
    tech: ['TypeScript', 'React', 'Tailwind CSS'],
    status: 'Público',
    code: 'https://github.com/felipe-santos-dev/meu-portifolio',
  },
];

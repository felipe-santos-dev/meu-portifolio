import type { SkillGroup, SkillLevel } from '@/types';

/* -------------------------------------------------------------------------
   COMPETÊNCIAS TÉCNICAS
   level: 'projeto'      -> usado em projeto concreto
          'aprendendo'   -> em estudo no momento
          'complementar' -> conhecimento de apoio
   Sem porcentagens: o que diferencia é o uso real, não uma barra.
------------------------------------------------------------------------- */

export const levelLabel: Record<SkillLevel, string> = {
  projeto: 'Usado em projeto',
  aprendendo: 'Em aprendizado',
  complementar: 'Conhecimento complementar',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Back-end',
    description: 'Onde quero atuar: regras de negócio, APIs e integração entre sistemas.',
    skills: [
      { name: 'Java', level: 'projeto' },
      { name: 'Spring Boot', level: 'projeto' },
      { name: 'Node.js', level: 'projeto' },
      { name: 'APIs REST', level: 'projeto' },
      { name: 'Programação orientada a objetos', level: 'projeto' },
      { name: 'Validação de dados', level: 'projeto' },
      { name: 'Tratamento de exceções', level: 'projeto' },
      { name: 'Python', level: 'projeto' },
    ],
  },
  {
    id: 'dados',
    title: 'Banco de dados',
    description: 'Modelagem e consulta de dados relacionais.',
    skills: [
      { name: 'SQL', level: 'projeto' },
      { name: 'PostgreSQL', level: 'projeto' },
      { name: 'MySQL', level: 'aprendendo' },
      { name: 'Modelagem de dados', level: 'aprendendo' },
      { name: 'Consultas e relacionamentos', level: 'projeto' },
    ],
  },
  {
    id: 'frontend',
    title: 'Front-end',
    description: 'O suficiente para entregar a interface de um projeto de ponta a ponta.',
    skills: [
      { name: 'HTML', level: 'projeto' },
      { name: 'CSS', level: 'projeto' },
      { name: 'JavaScript', level: 'projeto' },
      { name: 'TypeScript', level: 'projeto' },
      { name: 'React', level: 'projeto' },
      { name: 'Three.js', level: 'projeto' },
      { name: 'Responsividade', level: 'projeto' },
      { name: 'Consumo de APIs', level: 'projeto' },
    ],
  },
  {
    id: 'ferramentas',
    title: 'Ferramentas e práticas',
    description: 'Rotina de desenvolvimento, versionamento e entrega.',
    skills: [
      { name: 'Git', level: 'projeto' },
      { name: 'GitHub', level: 'projeto' },
      { name: 'GitHub Actions', level: 'projeto' },
      { name: 'Versionamento', level: 'projeto' },
      { name: 'Documentação', level: 'projeto' },
      { name: 'Testes automatizados', level: 'projeto' },
      { name: 'Linux', level: 'complementar' },
      { name: 'Deploy', level: 'aprendendo' },
    ],
  },
  {
    id: 'industria',
    title: 'Automação e indústria',
    description: 'Base técnica que trago do chão de fábrica e que orienta meu interesse em IIoT.',
    skills: [
      { name: 'CLP Siemens S7-1500', level: 'projeto' },
      { name: 'TIA Portal', level: 'projeto' },
      { name: 'IHM', level: 'projeto' },
      { name: 'ESP32', level: 'projeto' },
      { name: 'Inversores de frequência', level: 'projeto' },
      { name: 'Comandos elétricos', level: 'projeto' },
      { name: 'Leitura de diagramas', level: 'projeto' },
      { name: 'Automação industrial', level: 'projeto' },
      { name: 'IIoT', level: 'aprendendo' },
      { name: 'Integração IT/OT', level: 'aprendendo' },
    ],
  },
];

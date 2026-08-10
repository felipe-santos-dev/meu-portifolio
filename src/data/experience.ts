import type { ExperienceItem } from '@/types';

/* -------------------------------------------------------------------------
   EXPERIÊNCIA PROFISSIONAL
   Descrições genéricas por escolha: nenhuma informação interna de cliente,
   diagrama real ou dado de produção aparece aqui.
------------------------------------------------------------------------- */

export const experience: ExperienceItem[] = [
  {
    id: 'eletrans',
    role: 'Eletricista Industrial (Eletricista I)',
    company: 'Eletrans Automação e Elétrica',
    period: 'Desde fevereiro de 2026',
    current: true,
    context:
      'Manutenção elétrica em ambiente industrial de processo contínuo, com atuação em equipamentos, painéis e sistemas de automação.',
    responsibilities: [
      'Instalações e manutenção elétrica industrial',
      'Diagnóstico e correção de falhas em campo',
      'Trabalho com motores, painéis de comando e inversores de frequência',
      'Leitura e interpretação de diagramas elétricos',
      'Cumprimento de procedimentos técnicos e de segurança',
      'Contato diário com sistemas de automação e instrumentação',
    ],
    transferable: [
      'Diagnóstico de falhas',
      'Raciocínio lógico',
      'Atuação em ambiente crítico',
      'Leitura de documentação técnica',
      'Comunicação técnica',
      'Trabalho em equipe',
      'Atenção a detalhes',
      'Responsabilidade e organização',
    ],
  },
  {
    id: 'sao-martinho',
    role: 'Jovem Aprendiz — Elétrica e Manutenção',
    company: 'Usina São Martinho',
    period: 'EDITAR_PERIODO', // ex.: '2023 — 2024'
    context:
      'Primeira vivência industrial, acompanhando as rotinas de manutenção elétrica e a operação de equipamentos.',
    responsibilities: [
      'Apoio em montagem de painéis e comandos elétricos',
      'Atividades com motores e acionamentos',
      'Leitura de diagramas elétricos',
      'Apoio em atividades envolvendo CLP Siemens',
      'Formação prática em rotinas de manutenção industrial',
    ],
  },
];

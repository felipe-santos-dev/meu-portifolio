import type { ExperienceItem } from '@/types';

/* -------------------------------------------------------------------------
   EXPERIÊNCIA PROFISSIONAL
   Descrições genéricas por escolha: nenhum nome de empresa ou cliente,
   diagrama real ou dado de produção aparece aqui.
------------------------------------------------------------------------- */

export const experience: ExperienceItem[] = [
  {
    id: 'manutencao-industrial',
    role: 'Eletricista Industrial',
    company: 'Indústria de papel e celulose',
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
];

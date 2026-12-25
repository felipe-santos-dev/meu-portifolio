import type { EducationItem } from '@/types';
import { site } from './site';

export const education: EducationItem[] = [
  {
    id: 'fiap',
    course: 'Engenharia de Software — Bacharelado',
    institution: 'FIAP',
    period: `2026 — ${site.expectedGraduation}`,
    status: 'em-andamento',
    highlights: [
      'Lógica de programação, algoritmos e estruturas de dados',
      'Programação orientada a objetos com Java',
      'Desenvolvimento web e consumo de APIs',
      'Banco de dados relacional e modelagem',
      'Projetos práticos em formato de desafio, com entrega em equipe',
    ],
  },
  {
    id: 'mercury',
    course: 'Técnico em Automação Industrial',
    institution: 'Escola Técnica Mercury',
    period: 'Concluído em 2026',
    status: 'concluido',
    highlights: [
      'Programação de CLP em Ladder',
      'Instrumentação e redes industriais',
      'Acionamento de motores com inversores de frequência',
      'Comandos elétricos',
    ],
  },
  {
    id: 'senai',
    course: 'Eletricista de Manutenção Eletroeletrônica (CAI)',
    institution: 'SENAI',
    period: 'Concluído em novembro de 2025',
    status: 'concluido',
    highlights: [
      'Montagem e análise de painéis e comandos elétricos',
      'Programação de CLP Siemens e configuração de IHM',
      'Inversores de frequência e instrumentação',
      'Projeto integrador: esteira separadora automatizada',
    ],
  },
];

import type { EducationItem } from '@/types';
import { site } from './site';

export const education: EducationItem[] = [
  {
    id: 'fiap',
    course: 'Engenharia de Software — Bacharelado',
    institution: 'FIAP',
    period: `2026 — ${site.expectedGraduation} · ${site.currentTerm}`,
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
    id: 'senai',
    course: 'Técnico em Eletricista de Manutenção Eletroeletrônica',
    institution: 'SENAI',
    period: 'Concluído em novembro de 2025',
    status: 'concluido',
    highlights: [
      'Comandos elétricos e acionamentos',
      'Programação de CLP e configuração de IHM',
      'Inversores de frequência e instrumentação',
      'Segurança em instalações e serviços em eletricidade',
      'Projeto integrador: esteira separadora automatizada',
    ],
  },
];

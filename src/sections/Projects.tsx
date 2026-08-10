import { useMemo, useState } from 'react';
import type { ProjectCategory } from '@/types';
import { categoryOrder, projects } from '@/data/projects';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectModal } from '@/components/ProjectModal';
import { cn } from '@/lib/cn';

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'todos'>('todos');
  const [openId, setOpenId] = useState<string | null>(null);

  // Só exibe filtros que têm ao menos um projeto: nenhum botão leva a lista vazia.
  const categories = useMemo(
    () => categoryOrder.filter((category) => projects.some((p) => p.categories.includes(category))),
    [],
  );

  const visible = useMemo(
    () => (filter === 'todos' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const openProject = projects.find((project) => project.id === openId) ?? null;

  return (
    <Section id="projetos" labelledBy="projetos-titulo">
      <SectionTitle
        id="projetos-titulo"
        eyebrow="Projetos"
        title="O que eu construí e por quê"
        description="Cada projeto está descrito como estudo de caso: o problema, a solução, as decisões técnicas e o que aprendi. Abra os detalhes para ver o raciocínio completo."
      />

      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar projetos por tecnologia">
        <FilterButton active={filter === 'todos'} onClick={() => setFilter('todos')}>
          Todos
        </FilterButton>
        {categories.map((category) => (
          <FilterButton
            key={category}
            active={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </FilterButton>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} projetos exibidos.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setOpenId(project.id)} />
        ))}
      </div>

      {openProject && <ProjectModal project={openProject} onClose={() => setOpenId(null)} />}
    </Section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full border px-3.5 py-1.5 font-mono text-[0.74rem] uppercase tracking-wider transition-colors',
        active
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-line text-muted hover:border-accent/50 hover:text-ink',
      )}
    >
      {children}
    </button>
  );
}

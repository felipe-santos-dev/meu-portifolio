import { ArrowUpRight, Code2, FileText } from 'lucide-react';
import type { Project } from '@/types';
import { isPlaceholder } from '@/data/site';
import { StatusBadge, TechTag, PendingTag } from './Badge';
import { ProjectVisual } from './ProjectVisual';
import { Button, LinkButton } from './Button';

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const hasDemo = !isPlaceholder(project.links.demo);
  const hasCode = !isPlaceholder(project.links.code);

  return (
    <article className="panel group flex flex-col gap-5 p-5 transition-colors duration-200 hover:border-accent/50">
      <ProjectVisual visual={project.visual} image={project.image} imageAlt={project.imageAlt} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold tracking-tight">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>

      <dl className="space-y-3 border-l border-line pl-4 text-[0.9rem]">
        <div>
          <dt className="eyebrow mb-1 block text-muted">Problema</dt>
          <dd className="leading-relaxed text-ink/90">{project.problem}</dd>
        </div>
        <div>
          <dt className="eyebrow mb-1 block text-muted">Solução</dt>
          <dd className="leading-relaxed text-ink/90">{project.solution}</dd>
        </div>
      </dl>

      <ul className="flex flex-wrap gap-2" aria-label={`Tecnologias usadas em ${project.name}`}>
        {project.tech.map((tech) => (
          <li key={tech}>
            <TechTag>{tech}</TechTag>
          </li>
        ))}
      </ul>

      {project.draft && <PendingTag>Conteúdo a revisar</PendingTag>}

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <Button size="sm" onClick={onOpen} aria-label={`Ver detalhes do projeto ${project.name}`}>
          <FileText aria-hidden="true" className="h-4 w-4" />
          Ver detalhes
        </Button>

        {hasDemo ? (
          <LinkButton
            size="sm"
            variant="outline"
            href={project.links.demo}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Abrir a demonstração de ${project.name} em nova aba`}
          >
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            Ver projeto
          </LinkButton>
        ) : (
          <Button size="sm" variant="outline" disabled title="Link ainda não publicado">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            Ver projeto
          </Button>
        )}

        {hasCode ? (
          <LinkButton
            size="sm"
            variant="outline"
            href={project.links.code}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Abrir o código de ${project.name} no GitHub, em nova aba`}
          >
            <Code2 aria-hidden="true" className="h-4 w-4" />
            Ver código
          </LinkButton>
        ) : (
          <Button size="sm" variant="outline" disabled title="Repositório ainda não publicado">
            <Code2 aria-hidden="true" className="h-4 w-4" />
            Ver código
          </Button>
        )}
      </div>
    </article>
  );
}

import { useEffect, useRef } from 'react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import type { Project } from '@/types';
import { isPlaceholder } from '@/data/site';
import { StatusBadge, TechTag, PendingTag } from './Badge';
import { Button, LinkButton } from './Button';
import { FlowTrail } from './FlowTrail';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h4 className="eyebrow mb-3">{title}</h4>
      <div className="text-[0.95rem] leading-relaxed text-ink/90">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      // Mantém o foco dentro do modal enquanto ele estiver aberto.
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const hasDemo = !isPlaceholder(project.links.demo);
  const hasCode = !isPlaceholder(project.links.code);
  const { caseStudy } = project;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`projeto-${project.id}-titulo`}
        className="panel my-4 w-full max-w-3xl animate-riseIn"
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 rounded-t-lg border-b border-line bg-surface px-6 py-5">
          <div>
            <StatusBadge status={project.status} className="mb-2" />
            <h3
              id={`projeto-${project.id}-titulo`}
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {project.name}
            </h3>
          </div>
          <Button
            ref={closeRef}
            variant="outline"
            size="sm"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="shrink-0"
          >
            <X aria-hidden="true" className="h-4 w-4" />
            Fechar
          </Button>
        </header>

        <div className="space-y-6 px-6 py-6">
          {project.draft && (
            <PendingTag>Trechos marcados com EDITAR ainda precisam ser preenchidos</PendingTag>
          )}

          <p className="text-[1rem] leading-relaxed text-ink/90">{caseStudy.overview}</p>

          <Block title="Contexto">{caseStudy.context}</Block>
          <Block title="Problema">{caseStudy.problem}</Block>
          <Block title="Objetivo">{caseStudy.objective}</Block>
          <Block title="Solução desenvolvida">{caseStudy.solution}</Block>

          <Block title="Funcionalidades">
            <List items={caseStudy.features} />
          </Block>

          <Block title="Arquitetura e fluxo">
            <FlowTrail steps={caseStudy.flow} />
          </Block>

          <Block title="Tecnologias">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <TechTag>{tech}</TechTag>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Minha participação">{caseStudy.role}</Block>

          <Block title="Decisões técnicas">
            <ul className="space-y-4">
              {caseStudy.decisions.map((decision) => (
                <li key={decision.title}>
                  <p className="font-display font-medium text-ink">{decision.title}</p>
                  <p className="mt-1 text-muted">{decision.detail}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Desafios e como foram resolvidos">
            <ul className="space-y-4">
              {caseStudy.challenges.map((item) => (
                <li key={item.challenge} className="border-l border-line pl-4">
                  <p className="text-ink">{item.challenge}</p>
                  <p className="mt-1 text-muted">
                    <span className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">
                      Solução ·{' '}
                    </span>
                    {item.solution}
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Resultados">
            <List items={caseStudy.results} />
          </Block>

          <Block title="Aprendizados">
            <List items={caseStudy.learnings} />
          </Block>

          <Block title="Melhorias futuras">
            <List items={caseStudy.nextSteps} />
          </Block>

          <div className="flex flex-wrap gap-3 border-t border-line pt-6">
            {hasCode ? (
              <LinkButton href={project.links.code} target="_blank" rel="noreferrer noopener">
                <Code2 aria-hidden="true" className="h-4 w-4" />
                Ver código
              </LinkButton>
            ) : (
              <Button disabled title="Repositório ainda não publicado">
                <Code2 aria-hidden="true" className="h-4 w-4" />
                Ver código
              </Button>
            )}
            {hasDemo ? (
              <LinkButton
                variant="outline"
                href={project.links.demo}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                Ver demonstração
              </LinkButton>
            ) : (
              <Button variant="outline" disabled title="Demonstração ainda não publicada">
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                Ver demonstração
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

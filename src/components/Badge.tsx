import type { ProjectStatus, SkillLevel } from '@/types';
import { statusLabel } from '@/data/projects';
import { cn } from '@/lib/cn';

/** Status do projeto no formato de sinaleiro de painel: um LED e o rótulo. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const tone =
    status === 'concluido'
      ? 'text-accent'
      : status === 'em-desenvolvimento'
        ? 'text-signal'
        : 'text-muted';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em]',
        tone,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 rounded-full bg-current',
          status === 'em-desenvolvimento' && 'animate-blink',
        )}
      />
      {statusLabel[status]}
    </span>
  );
}

export function TechTag({ children }: { children: string }) {
  return (
    <span className="rounded border border-line bg-raised px-2 py-1 font-mono text-[0.7rem] text-muted">
      {children}
    </span>
  );
}

const levelTone: Record<SkillLevel, string> = {
  projeto: 'border-accent/40 text-ink before:bg-accent',
  aprendendo: 'border-signal/40 text-ink before:bg-signal',
  complementar: 'border-line text-muted before:bg-muted',
};

export function SkillTag({ name, level }: { name: string; level: SkillLevel }) {
  return (
    <li
      className={cn(
        'inline-flex items-center gap-2 rounded border bg-raised/60 px-2.5 py-1.5 text-[0.82rem]',
        'before:h-1.5 before:w-1.5 before:rounded-full before:content-[""]',
        levelTone[level],
      )}
    >
      {name}
    </li>
  );
}

/** Marca visual de conteúdo pendente de preenchimento pelo candidato. */
export function PendingTag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-signal/50 bg-signal/10 px-2 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-signal">
      {children}
    </span>
  );
}

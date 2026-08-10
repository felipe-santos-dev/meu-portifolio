import { experience } from '@/data/experience';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';
import { cn } from '@/lib/cn';

export function Experience() {
  return (
    <Section id="experiencia" labelledBy="experiencia-titulo">
      <SectionTitle
        id="experiencia-titulo"
        eyebrow="Experiência"
        title="Trajetória profissional"
        description="Descrições genéricas por escolha: nenhum dado interno, diagrama real ou informação de cliente aparece aqui."
      />

      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
        {experience.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                'absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full border-2 sm:-left-[2.35rem]',
                item.current ? 'border-accent bg-accent/30' : 'border-line bg-bg',
              )}
            />
            <div className="panel p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                <span className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-[0.92rem] text-muted">{item.company}</p>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-ink/90">{item.context}</p>

              <h4 className="eyebrow mt-5 mb-2">Responsabilidades</h4>
              <ul className="space-y-1.5 text-[0.92rem] text-muted">
                {item.responsibilities.map((task) => (
                  <li key={task} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    {task}
                  </li>
                ))}
              </ul>

              {item.transferable && (
                <>
                  <h4 className="eyebrow mt-5 mb-2">O que levo para o desenvolvimento</h4>
                  <ul className="flex flex-wrap gap-2">
                    {item.transferable.map((skill) => (
                      <li
                        key={skill}
                        className="rounded border border-line bg-raised px-2 py-1 text-[0.78rem] text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

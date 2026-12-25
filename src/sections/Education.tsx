import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { education } from '@/data/education';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';

export function Education() {
  return (
    <Section id="formacao" labelledBy="formacao-titulo">
      <SectionTitle
        id="formacao-titulo"
        eyebrow="Formação"
        title="Formação acadêmica e técnica"
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {education.map((item) => {
          const Icon = item.status === 'em-andamento' ? GraduationCap : CheckCircle2;
          return (
            <article key={item.id} className="panel p-5">
              <div className="mb-4 flex items-center gap-3">
                <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                <span className="font-mono text-[0.72rem] uppercase tracking-widest text-muted">
                  {item.status === 'em-andamento' ? 'Em andamento' : 'Concluído'}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug">{item.course}</h3>
              <p className="mt-1 text-[0.92rem] text-muted">
                {item.institution} · {item.period}
              </p>
              <ul className="mt-4 space-y-1.5 text-[0.9rem] text-muted">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

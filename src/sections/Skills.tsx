import { levelLabel, skillGroups } from '@/data/skills';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';
import { SkillTag } from '@/components/Badge';

const legend = [
  { level: 'projeto', dot: 'bg-accent' },
  { level: 'aprendendo', dot: 'bg-signal' },
  { level: 'complementar', dot: 'bg-muted' },
] as const;

export function Skills() {
  return (
    <Section id="tecnologias" labelledBy="tecnologias-titulo">
      <SectionTitle
        id="tecnologias-titulo"
        eyebrow="Tecnologias"
        title="O que eu uso, o que estou aprendendo"
        description="Sem barras de porcentagem: o que diferencia uma tecnologia da outra aqui é se ela já foi usada em projeto, se está em estudo ou se é conhecimento de apoio."
      />

      <ul className="mb-8 flex flex-wrap gap-4">
        {legend.map((item) => (
          <li key={item.level} className="flex items-center gap-2 text-[0.82rem] text-muted">
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
            {levelLabel[item.level]}
          </li>
        ))}
      </ul>

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <article key={group.id} className="panel p-5">
            <h3 className="font-display text-lg font-semibold">{group.title}</h3>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillTag key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

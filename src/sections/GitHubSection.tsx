import { useEffect, useState } from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import type { Repo } from '@/types';
import { isPlaceholder, site } from '@/data/site';
import { repos as localRepos } from '@/data/repos';
import { fetchRepos } from '@/lib/github';
import { SectionTitle } from '@/components/SectionTitle';
import { Section } from '@/components/Section';
import { Button, LinkButton } from '@/components/Button';
import { TechTag } from '@/components/Badge';

type Source = 'local' | 'api';

export function GitHubSection() {
  const [list, setList] = useState<Repo[]>(localRepos);
  const [source, setSource] = useState<Source>('local');
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    if (isPlaceholder(site.githubUser)) return;

    let active = true;
    fetchRepos(site.githubUser)
      .then((data) => {
        if (!active || data.length === 0) return;
        setList(data);
        setSource('api');
      })
      .catch(() => {
        // A página não depende da API: mantém a lista local e avisa discretamente.
        if (active) setApiFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const hasProfile = !isPlaceholder(site.github);

  return (
    <Section id="github" labelledBy="github-titulo">
      <SectionTitle
        id="github-titulo"
        eyebrow="GitHub"
        title="Código aberto para consulta"
        description="Os repositórios abaixo reúnem o que já está publicado. O histórico de commits mostra melhor do que qualquer texto como eu evoluí."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {list.map((repo) => {
          const hasCode = !isPlaceholder(repo.code);
          return (
            <article key={repo.name} className="panel flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[0.95rem] text-ink">{repo.name}</h3>
                <span className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">
                  {repo.status}
                </span>
              </div>
              <p className="text-[0.92rem] leading-relaxed text-muted">{repo.description}</p>
              {repo.tech.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {repo.tech.map((tech) => (
                    <li key={tech}>
                      <TechTag>{tech}</TechTag>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {hasCode ? (
                  <LinkButton
                    size="sm"
                    variant="outline"
                    href={repo.code}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Abrir o repositório ${repo.name} no GitHub`}
                  >
                    Ver código
                  </LinkButton>
                ) : (
                  <Button size="sm" variant="outline" disabled title="Repositório ainda não publicado">
                    Ver código
                  </Button>
                )}
                {repo.demo && !isPlaceholder(repo.demo) && (
                  <LinkButton
                    size="sm"
                    variant="ghost"
                    href={repo.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    Demonstração
                  </LinkButton>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {hasProfile ? (
          <LinkButton href={site.github} target="_blank" rel="noreferrer noopener">
            <Github aria-hidden="true" className="h-4 w-4" />
            Ver perfil no GitHub
          </LinkButton>
        ) : (
          <Button disabled title="Perfil do GitHub ainda não configurado">
            <Github aria-hidden="true" className="h-4 w-4" />
            Ver perfil no GitHub
          </Button>
        )}

        {apiFailed && (
          <p role="status" className="text-[0.85rem] text-muted">
            A lista veio do próprio portfólio: o GitHub não respondeu agora.
          </p>
        )}
        {source === 'api' && (
          <p className="text-[0.85rem] text-muted">Repositórios atualizados direto do GitHub.</p>
        )}
      </div>
    </Section>
  );
}

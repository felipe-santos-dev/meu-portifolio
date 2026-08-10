import type { Repo } from '@/types';

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  archived: boolean;
  fork: boolean;
  stargazers_count: number;
  pushed_at: string;
}

/**
 * Busca os repositórios públicos mais recentes.
 * Lança erro em qualquer falha: quem chama decide o que exibir no lugar.
 */
export async function fetchRepos(user: string, limit = 4): Promise<Repo[]> {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=12`,
    { headers: { Accept: 'application/vnd.github+json' } },
  );

  if (!response.ok) {
    throw new Error(`GitHub respondeu ${response.status}`);
  }

  const data: GitHubRepo[] = await response.json();

  return data
    .filter((repo) => !repo.fork && !repo.archived)
    .slice(0, limit)
    .map((repo) => ({
      name: repo.name,
      description: repo.description ?? 'Sem descrição no repositório.',
      tech: [repo.language, ...(repo.topics ?? [])].filter((t): t is string => Boolean(t)).slice(0, 4),
      status: repo.stargazers_count > 0 ? `${repo.stargazers_count} estrelas` : 'Público',
      code: repo.html_url,
      demo: repo.homepage || undefined,
    }));
}

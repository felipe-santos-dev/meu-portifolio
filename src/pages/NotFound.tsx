import { Home } from 'lucide-react';
import { LinkButton } from '@/components/Button';
import { site } from '@/data/site';

export default function NotFound() {
  return (
    <main className="container-page relative z-10 flex min-h-screen flex-col items-center justify-center py-20 text-center">
      <span className="eyebrow mb-6">Erro 404</span>

      <svg
        viewBox="0 0 320 80"
        className="mb-8 w-full max-w-sm"
        role="img"
        aria-label="Ilustração de um circuito interrompido"
      >
        <line x1="0" y1="40" x2="120" y2="40" className="stroke-accent" strokeWidth="2" />
        <line
          x1="200"
          y1="40"
          x2="320"
          y2="40"
          className="stroke-line"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
        <circle cx="120" cy="40" r="6" className="fill-bg stroke-accent" strokeWidth="2" />
        <circle cx="200" cy="40" r="6" className="fill-bg stroke-line" strokeWidth="2" />
        <path d="M140 26 L160 54 M180 26 L160 54" className="stroke-signal" strokeWidth="2" fill="none" />
      </svg>

      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Este endereço não leva a lugar nenhum
      </h1>
      <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-muted">
        A página que você tentou abrir não existe neste portfólio. Volte ao início para ver os
        projetos, as tecnologias e o contato de {site.name}.
      </p>

      <LinkButton href={import.meta.env.BASE_URL} className="mt-8">
        <Home aria-hidden="true" className="h-4 w-4" />
        Voltar ao início
      </LinkButton>
    </main>
  );
}

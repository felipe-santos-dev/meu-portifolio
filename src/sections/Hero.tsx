import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { isPlaceholder, site } from '@/data/site';
import { Button, LinkButton } from '@/components/Button';
import { SignalFlow } from '@/components/SignalFlow';

export function Hero() {
  const hasGithub = !isPlaceholder(site.github);
  const hasLinkedin = !isPlaceholder(site.linkedin);
  const hasResume = !isPlaceholder(site.resumePath);

  return (
    <section id="inicio" className="container-page scroll-mt-24 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent animate-blink" />
            {site.availability}
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>

          <p className="mt-5 font-display text-lg text-ink/90 sm:text-xl">
            {site.headline}
            <span className="mt-2 block font-mono text-[0.82rem] uppercase tracking-[0.12em] text-accent">
              {site.subheadline}
            </span>
          </p>

          <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-muted">{site.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="#projetos">
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
              Ver projetos
            </LinkButton>

            {hasResume && (
              <LinkButton
                variant="outline"
                href={site.resumePath}
                download
                aria-label="Baixar currículo em PDF"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Baixar currículo
              </LinkButton>
            )}

            {hasGithub ? (
              <LinkButton variant="outline" href={site.github} target="_blank" rel="noreferrer noopener">
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </LinkButton>
            ) : (
              <Button variant="outline" disabled title="Link do GitHub ainda não configurado">
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </Button>
            )}

            {hasLinkedin ? (
              <LinkButton
                variant="outline"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </LinkButton>
            ) : (
              <Button variant="outline" disabled title="Link do LinkedIn ainda não configurado">
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </Button>
            )}
          </div>

          <p className="mt-10 border-l-2 border-accent pl-4 font-display text-[1.05rem] text-ink">
            {site.differentiator}
          </p>
        </div>

        <SignalFlow />
      </div>
    </section>
  );
}

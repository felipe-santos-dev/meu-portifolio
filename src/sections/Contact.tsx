import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { isPlaceholder, site } from '@/data/site';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';
import { Button, LinkButton } from '@/components/Button';
import { ContactForm } from '@/components/ContactForm';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const emailPending = isPlaceholder(site.email);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Área de transferência bloqueada: o e-mail continua visível para cópia manual.
      setCopied(false);
    }
  }

  return (
    <Section id="contato" labelledBy="contato-titulo">
      <SectionTitle
        id="contato-titulo"
        eyebrow="Contato"
        title="Vamos conversar sobre back-end, automação ou uma vaga?"
        description="Procuro estágio ou vaga júnior em desenvolvimento. Se o assunto for API, integração de sistemas ou dado de equipamento, melhor ainda."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="panel space-y-5 p-6">
          <div>
            <span className="eyebrow mb-2 block">E-mail</span>
            <div className="flex flex-wrap items-center gap-2">
              <Mail aria-hidden="true" className="h-4 w-4 text-accent" />
              <span className={emailPending ? 'font-mono text-[0.9rem] text-signal' : 'text-[0.95rem]'}>
                {site.email}
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="mt-3"
              onClick={copyEmail}
              disabled={emailPending}
              title={emailPending ? 'E-mail ainda não configurado' : undefined}
            >
              {copied ? (
                <Check aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Copy aria-hidden="true" className="h-4 w-4" />
              )}
              {copied ? 'E-mail copiado' : 'Copiar e-mail'}
            </Button>
            <p aria-live="polite" className="sr-only">
              {copied ? 'E-mail copiado para a área de transferência.' : ''}
            </p>
          </div>

          <div className="border-t border-line pt-5">
            <span className="eyebrow mb-2 block">Localização</span>
            <p className="flex items-center gap-2 text-[0.95rem] text-muted">
              <MapPin aria-hidden="true" className="h-4 w-4 text-accent" />
              {site.location}
            </p>
          </div>

          <div className="border-t border-line pt-5">
            <span className="eyebrow mb-3 block">Redes</span>
            <div className="flex flex-wrap gap-2">
              {isPlaceholder(site.linkedin) ? (
                <Button size="sm" variant="outline" disabled title="LinkedIn ainda não configurado">
                  <Linkedin aria-hidden="true" className="h-4 w-4" />
                  LinkedIn
                </Button>
              ) : (
                <LinkButton
                  size="sm"
                  variant="outline"
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Linkedin aria-hidden="true" className="h-4 w-4" />
                  LinkedIn
                </LinkButton>
              )}
              {isPlaceholder(site.github) ? (
                <Button size="sm" variant="outline" disabled title="GitHub ainda não configurado">
                  <Github aria-hidden="true" className="h-4 w-4" />
                  GitHub
                </Button>
              ) : (
                <LinkButton
                  size="sm"
                  variant="outline"
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Github aria-hidden="true" className="h-4 w-4" />
                  GitHub
                </LinkButton>
              )}
            </div>
          </div>

          {!isPlaceholder(site.phone) && (
            <div className="border-t border-line pt-5">
              <span className="eyebrow mb-2 block">Telefone</span>
              <p className="text-[0.95rem] text-muted">{site.phone}</p>
            </div>
          )}
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}

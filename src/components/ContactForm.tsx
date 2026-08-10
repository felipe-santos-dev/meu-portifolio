import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { isPlaceholder, site } from '@/data/site';
import { cn } from '@/lib/cn';
import { Button } from './Button';

interface FormState {
  nome: string;
  email: string;
  empresa: string;
  assunto: string;
  mensagem: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const empty: FormState = { nome: '', email: '', empresa: '', assunto: '', mensagem: '' };
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (values.nome.trim().length < 2) errors.nome = 'Informe seu nome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Informe um e-mail válido, no formato nome@empresa.com.';
  if (values.assunto.trim().length < 3) errors.assunto = 'Informe o assunto da mensagem.';
  if (values.mensagem.trim().length < 15)
    errors.mensagem = 'Escreva ao menos 15 caracteres para eu entender o contexto.';
  return errors;
}

const fieldClass =
  'w-full rounded-md border border-line bg-bg px-3 py-2.5 text-[0.95rem] text-ink placeholder:text-muted/60 transition-colors focus:border-accent';

export function ContactForm() {
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'enviando' | 'enviado' | 'erro'>('idle');
  const [feedback, setFeedback] = useState('');
  const honeypot = useRef('');
  const openedAt = useRef(Date.now());

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Antispam: campo oculto preenchido ou envio quase instantâneo.
    if (honeypot.current || Date.now() - openedAt.current < 3000) {
      setStatus('erro');
      setFeedback('Não foi possível enviar a mensagem. Tente novamente em alguns segundos.');
      return;
    }

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('erro');
      setFeedback('Revise os campos destacados antes de enviar.');
      return;
    }

    if (!endpoint) {
      // Sem serviço configurado: abre o cliente de e-mail com a mensagem pronta.
      if (isPlaceholder(site.email)) {
        setStatus('erro');
        setFeedback('O e-mail de contato ainda não foi configurado neste portfólio.');
        return;
      }
      const corpo = `Nome: ${values.nome}\nEmpresa: ${values.empresa || '-'}\nE-mail: ${values.email}\n\n${values.mensagem}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.assunto)}&body=${encodeURIComponent(corpo)}`;
      setStatus('enviado');
      setFeedback('Abri seu aplicativo de e-mail com a mensagem preenchida. É só enviar.');
      return;
    }

    try {
      setStatus('enviando');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Serviço respondeu ${response.status}`);
      setStatus('enviado');
      setFeedback('Mensagem enviada. Respondo assim que possível.');
      setValues(empty);
    } catch {
      setStatus('erro');
      setFeedback(
        isPlaceholder(site.email)
          ? 'O envio falhou. Tente novamente mais tarde.'
          : `O envio falhou. Você pode escrever direto para ${site.email}.`,
      );
    }
  }

  const submitting = status === 'enviando';

  return (
    <form onSubmit={handleSubmit} noValidate className="panel space-y-4 p-6">
      {/* Campo isca: invisível para pessoas, atrativo para robôs. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="site-web">Não preencha este campo</label>
        <input
          id="site-web"
          name="site-web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          onChange={(event) => {
            honeypot.current = event.target.value;
          }}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="nome" label="Nome" error={errors.nome}>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            value={values.nome}
            onChange={update('nome')}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? 'nome-erro' : undefined}
            className={cn(fieldClass, errors.nome && 'border-signal')}
            placeholder="Como devo te chamar"
          />
        </Field>

        <Field id="email" label="E-mail" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-erro' : undefined}
            className={cn(fieldClass, errors.email && 'border-signal')}
            placeholder="nome@empresa.com"
          />
        </Field>

        <Field id="empresa" label="Empresa" optional>
          <input
            id="empresa"
            name="empresa"
            type="text"
            autoComplete="organization"
            value={values.empresa}
            onChange={update('empresa')}
            className={fieldClass}
            placeholder="Onde você trabalha"
          />
        </Field>

        <Field id="assunto" label="Assunto" error={errors.assunto}>
          <input
            id="assunto"
            name="assunto"
            type="text"
            value={values.assunto}
            onChange={update('assunto')}
            aria-invalid={Boolean(errors.assunto)}
            aria-describedby={errors.assunto ? 'assunto-erro' : undefined}
            className={cn(fieldClass, errors.assunto && 'border-signal')}
            placeholder="Vaga, projeto, conversa técnica"
          />
        </Field>
      </div>

      <Field id="mensagem" label="Mensagem" error={errors.mensagem}>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          value={values.mensagem}
          onChange={update('mensagem')}
          aria-invalid={Boolean(errors.mensagem)}
          aria-describedby={errors.mensagem ? 'mensagem-erro' : undefined}
          className={cn(fieldClass, 'resize-y', errors.mensagem && 'border-signal')}
          placeholder="Conte o contexto: vaga, projeto ou dúvida técnica."
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={submitting}>
          <Send aria-hidden="true" className="h-4 w-4" />
          {submitting ? 'Enviando…' : 'Enviar mensagem'}
        </Button>

        {feedback && (
          <p
            role={status === 'erro' ? 'alert' : 'status'}
            className={cn('text-[0.88rem]', status === 'erro' ? 'text-signal' : 'text-accent')}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.85rem] font-medium text-ink">
        {label}
        {optional && <span className="ml-2 font-normal text-muted">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} className="mt-1.5 text-[0.8rem] text-signal">
          {error}
        </p>
      )}
    </div>
  );
}

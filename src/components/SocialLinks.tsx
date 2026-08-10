import { Github, Linkedin, Mail } from 'lucide-react';
import { isPlaceholder, site } from '@/data/site';
import { cn } from '@/lib/cn';

const iconClass =
  'inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent';

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { href: site.github, label: 'GitHub', Icon: Github, external: true },
    { href: site.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
    { href: `mailto:${site.email}`, label: 'E-mail', Icon: Mail, external: false, raw: site.email },
  ];

  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map(({ href, label, Icon, external, raw }) => {
        const pending = isPlaceholder(raw ?? href);
        return (
          <li key={label}>
            {pending ? (
              <span className={cn(iconClass, 'opacity-40')} title={`${label} ainda não configurado`}>
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">{label} ainda não configurado</span>
              </span>
            ) : (
              <a
                href={href}
                className={iconClass}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

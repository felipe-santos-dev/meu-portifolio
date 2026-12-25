import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { isPlaceholder, navItems, site } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/cn';
import { LinkButton } from './Button';
import { SocialLinks } from './SocialLinks';
import { ThemeToggle } from './ThemeToggle';

const sectionIds = navItems.map((item) => item.id);
const hasResume = !isPlaceholder(site.resumePath);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        scrolled || open ? 'border-line bg-bg/90 backdrop-blur' : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Ir para o início">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded border border-line font-mono text-[0.7rem] text-accent"
          >
            FS
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold">{site.name}</span>
            <span className="block font-mono text-[0.66rem] uppercase tracking-widest text-muted">
              Back-end · Automação
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded px-3 py-2 text-[0.86rem] transition-colors',
                      isActive ? 'text-accent' : 'text-muted hover:text-ink',
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden sm:flex" />
          <ThemeToggle />
          {hasResume && (
            <LinkButton
              size="sm"
              href={site.resumePath}
              download
              className="hidden md:inline-flex"
              aria-label="Baixar currículo em PDF"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Currículo
            </LinkButton>
          )}

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" className="border-t border-line bg-bg lg:hidden">
          <nav aria-label="Navegação principal (mobile)" className="container-page py-4">
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'block rounded px-3 py-2.5 text-[0.95rem]',
                      active === item.id ? 'bg-raised text-accent' : 'text-muted',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
              <SocialLinks />
              {hasResume && (
                <LinkButton size="sm" href={site.resumePath} download>
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Currículo
                </LinkButton>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

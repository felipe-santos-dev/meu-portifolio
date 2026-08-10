import { site } from '@/data/site';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold">{site.name}</p>
          <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted">
            {site.headline} · {site.location}
          </p>
        </div>
        <SocialLinks />
      </div>
      <div className="container-page pb-8 text-[0.78rem] text-muted">
        Portfólio construído com React, TypeScript e Tailwind CSS.
      </div>
    </footer>
  );
}

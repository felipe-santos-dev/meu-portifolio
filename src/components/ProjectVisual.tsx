import { useState } from 'react';
import type { ProjectVisual as Visual } from '@/types';

/**
 * Ilustração leve para os cards. Se o projeto tiver um print em /public,
 * ele é exibido; se a imagem falhar, o desenho abaixo entra no lugar.
 */
export function ProjectVisual({
  visual,
  image,
  imageAlt,
}: {
  visual: Visual;
  image?: string;
  imageAlt?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (image && !imageFailed) {
    return (
      <img
        src={image}
        alt={imageAlt ?? ''}
        loading="lazy"
        decoding="async"
        width={400}
        height={200}
        onError={() => setImageFailed(true)}
        className="aspect-[2/1] w-full rounded-md border border-line object-cover"
      />
    );
  }

  return (
    <div className="aspect-[2/1] w-full overflow-hidden rounded-md border border-line bg-raised">
      <svg viewBox="0 0 400 200" className="h-full w-full" role="presentation" aria-hidden="true">
        {shapes[visual]}
      </svg>
    </div>
  );
}

const frame = (
  <>
    <rect x="0" y="0" width="400" height="200" className="fill-raised" />
    <g className="stroke-line" strokeWidth="1" opacity="0.5">
      <line x1="0" y1="40" x2="400" y2="40" />
      <line x1="0" y1="80" x2="400" y2="80" />
      <line x1="0" y1="120" x2="400" y2="120" />
      <line x1="0" y1="160" x2="400" y2="160" />
    </g>
  </>
);

const shapes: Record<Visual, JSX.Element> = {
  'fluxo-industrial': (
    <>
      {frame}
      <g className="stroke-line" strokeWidth="1.5" fill="none">
        <line x1="60" y1="100" x2="120" y2="100" />
        <line x1="180" y1="100" x2="240" y2="100" />
        <line x1="300" y1="100" x2="340" y2="100" />
      </g>
      <g className="fill-surface stroke-accent" strokeWidth="1.5">
        <circle cx="40" cy="100" r="16" />
        <rect x="120" y="76" width="60" height="48" rx="5" />
        <rect x="240" y="76" width="60" height="48" rx="5" />
        <rect x="340" y="70" width="44" height="60" rx="5" />
      </g>
      <g className="fill-muted font-mono" fontSize="9" textAnchor="middle">
        <text x="40" y="140">SENSOR</text>
        <text x="150" y="140">CLP</text>
        <text x="270" y="140">ESP32</text>
        <text x="362" y="146">WEB</text>
      </g>
      <g className="stroke-signal" strokeWidth="2">
        <line x1="128" y1="88" x2="172" y2="88" />
        <line x1="128" y1="100" x2="160" y2="100" />
      </g>
    </>
  ),
  terminal: (
    <>
      <rect x="0" y="0" width="400" height="200" className="fill-surface" />
      <rect x="0" y="0" width="400" height="26" className="fill-raised" />
      <g className="fill-muted">
        <circle cx="16" cy="13" r="4" />
        <circle cx="32" cy="13" r="4" />
        <circle cx="48" cy="13" r="4" />
      </g>
      <g className="fill-line">
        <rect x="20" y="46" width="120" height="7" rx="3.5" />
        <rect x="20" y="70" width="220" height="7" rx="3.5" />
        <rect x="20" y="94" width="180" height="7" rx="3.5" />
        <rect x="20" y="142" width="150" height="7" rx="3.5" />
        <rect x="20" y="166" width="90" height="7" rx="3.5" />
      </g>
      <rect x="20" y="118" width="240" height="7" rx="3.5" className="fill-accent" opacity="0.8" />
      <g className="fill-signal">
        <rect x="270" y="118" width="34" height="7" rx="3.5" />
        <rect x="250" y="70" width="26" height="7" rx="3.5" />
      </g>
    </>
  ),
  navegador: (
    <>
      <rect x="0" y="0" width="400" height="200" className="fill-surface" />
      <rect x="0" y="0" width="400" height="30" className="fill-raised" />
      <rect x="70" y="9" width="230" height="12" rx="6" className="fill-line" />
      <g className="fill-muted">
        <circle cx="18" cy="15" r="4" />
        <circle cx="34" cy="15" r="4" />
        <circle cx="50" cy="15" r="4" />
      </g>
      <g className="stroke-line" strokeWidth="1" fill="none">
        <rect x="20" y="48" width="360" height="34" rx="5" />
        <rect x="20" y="92" width="360" height="34" rx="5" />
        <rect x="20" y="136" width="360" height="34" rx="5" />
      </g>
      <g className="fill-accent" fontSize="10" fontFamily="monospace">
        <text x="34" y="69">GET</text>
        <text x="34" y="113">POST</text>
        <text x="34" y="157">PUT</text>
      </g>
      <g className="fill-line">
        <rect x="76" y="61" width="150" height="8" rx="4" />
        <rect x="84" y="105" width="120" height="8" rx="4" />
        <rect x="72" y="149" width="170" height="8" rx="4" />
      </g>
      <g className="fill-signal" opacity="0.85">
        <rect x="330" y="61" width="34" height="8" rx="4" />
        <rect x="330" y="105" width="34" height="8" rx="4" />
        <rect x="330" y="149" width="34" height="8" rx="4" />
      </g>
    </>
  ),
  formulario: (
    <>
      <rect x="0" y="0" width="400" height="200" className="fill-surface" />
      <rect x="0" y="0" width="400" height="6" className="fill-accent" />
      <g className="stroke-line" strokeWidth="1" fill="none">
        <rect x="30" y="34" width="150" height="26" rx="4" />
        <rect x="30" y="74" width="340" height="26" rx="4" />
        <rect x="30" y="114" width="340" height="26" rx="4" />
      </g>
      <g className="fill-line">
        <rect x="40" y="43" width="70" height="8" rx="4" />
        <rect x="40" y="83" width="160" height="8" rx="4" />
        <rect x="40" y="123" width="120" height="8" rx="4" />
      </g>
      <g className="stroke-accent" strokeWidth="1.5" fill="none">
        <rect x="30" y="158" width="14" height="14" rx="3" />
        <path d="M33 165 l3.5 3.5 L41 161" />
        <rect x="120" y="158" width="14" height="14" rx="3" />
        <path d="M123 165 l3.5 3.5 L131 161" />
      </g>
      <g className="fill-line">
        <rect x="52" y="161" width="52" height="8" rx="4" />
        <rect x="142" y="161" width="66" height="8" rx="4" />
      </g>
      <rect x="300" y="152" width="70" height="26" rx="4" className="fill-accent" opacity="0.85" />
    </>
  ),
  tabela: (
    <>
      <rect x="0" y="0" width="400" height="200" className="fill-surface" />
      <rect x="0" y="0" width="400" height="34" className="fill-raised" />
      <g className="fill-muted">
        <rect x="24" y="15" width="60" height="6" rx="3" />
        <rect x="180" y="15" width="40" height="6" rx="3" />
        <rect x="300" y="15" width="40" height="6" rx="3" />
      </g>
      {[54, 90, 126, 162].map((y, index) => (
        <g key={y}>
          <line x1="0" y1={y + 24} x2="400" y2={y + 24} className="stroke-line" strokeWidth="1" />
          <circle cx="34" cy={y + 6} r="7" className={index === 0 ? 'fill-accent' : 'fill-line'} />
          <rect x="52" y={y + 2} width={110 - index * 12} height="8" rx="4" className="fill-line" />
          <rect x="180" y={y + 2} width="30" height="8" rx="4" className="fill-line" />
          <rect
            x="300"
            y={y + 2}
            width={46 - index * 6}
            height="8"
            rx="4"
            className={index === 0 ? 'fill-accent' : 'fill-signal'}
            opacity={index === 0 ? 0.9 : 0.5}
          />
        </g>
      ))}
    </>
  ),
};

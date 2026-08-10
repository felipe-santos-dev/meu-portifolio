import { useReducedMotion } from '@/hooks/useReducedMotion';

const nodes = [
  { y: 46, title: 'Sensor', detail: 'sinal do processo' },
  { y: 116, title: 'CLP S7-1500', detail: 'lógica e intertravamento' },
  { y: 186, title: 'Gateway ESP32', detail: 'coleta e publicação' },
  { y: 274, title: 'API back-end', detail: 'regra de negócio e persistência' },
  { y: 344, title: 'Interface web', detail: 'operação e acompanhamento' },
];

const BUS_X = 44;

/**
 * Elemento visual do topo da página: a cadeia que liga o chão de fábrica ao
 * software, com a fronteira entre os domínios OT e IT marcada no meio.
 */
export function SignalFlow() {
  const reducedMotion = useReducedMotion();

  return (
    <figure className="panel relative overflow-hidden p-5 sm:p-6">
      <figcaption className="mb-4 flex items-center justify-between gap-4">
        <span className="eyebrow">Do sensor à interface</span>
        <span className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">IT / OT</span>
      </figcaption>

      <svg
        viewBox="0 0 480 392"
        className="w-full"
        role="img"
        aria-label="Diagrama da cadeia de integração: sensor, CLP Siemens S7-1500, gateway ESP32, API back-end e interface web, com a fronteira entre os domínios OT e IT entre o gateway e a API."
      >
        {/* Barramento vertical */}
        <path d={`M${BUS_X},30 V360`} className="stroke-line" strokeWidth="1.5" fill="none" />

        {!reducedMotion && (
          <path
            d={`M${BUS_X},30 V360`}
            className="stroke-accent animate-pulseFlow"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="60 260"
            strokeLinecap="round"
          />
        )}

        {/* Fronteira OT / IT */}
        <line
          x1="16"
          y1="230"
          x2="464"
          y2="230"
          className="stroke-line"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <text x="16" y="222" className="fill-muted font-mono text-[10px] uppercase tracking-widest">
          OT · automação
        </text>
        <text x="16" y="248" className="fill-muted font-mono text-[10px] uppercase tracking-widest">
          IT · software
        </text>

        {nodes.map((node, index) => (
          <g key={node.title}>
            <line
              x1={BUS_X}
              y1={node.y}
              x2={BUS_X + 32}
              y2={node.y}
              className="stroke-line"
              strokeWidth="1.5"
            />
            <circle
              cx={BUS_X}
              cy={node.y}
              r="4.5"
              className="fill-bg stroke-accent"
              strokeWidth="1.5"
            />
            <rect
              x={BUS_X + 32}
              y={node.y - 24}
              width={404 - BUS_X}
              height="48"
              rx="6"
              className="fill-raised stroke-line"
              strokeWidth="1"
            />
            <text
              x={BUS_X + 48}
              y={node.y - 3}
              className="fill-ink font-display text-[15px] font-medium"
            >
              {node.title}
            </text>
            <text x={BUS_X + 48} y={node.y + 15} className="fill-muted text-[12px]">
              {node.detail}
            </text>
            <text
              x={430 - BUS_X + 32}
              y={node.y + 4}
              textAnchor="end"
              className="fill-muted font-mono text-[11px]"
            >
              {String(index + 1).padStart(2, '0')}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

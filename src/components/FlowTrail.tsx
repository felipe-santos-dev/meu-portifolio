import { ChevronRight } from 'lucide-react';

/** Sequência de etapas desenhada como uma trilha de sinal. */
export function FlowTrail({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-2">
          <span className="rounded border border-line bg-raised px-3 py-1.5 font-mono text-[0.78rem] text-ink">
            {step}
          </span>
          {index < steps.length - 1 && (
            <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
          )}
        </li>
      ))}
    </ol>
  );
}

import { PIPELINE_STEPS } from "@/content/artpraxis";

export function ArchitectureDiagram() {
  return (
    <figure className="overflow-hidden border border-border bg-paper-elevated">
      <figcaption className="border-b border-border px-5 py-4 text-sm text-muted sm:px-6">
        ArtPraxis generation and validation pipeline
      </figcaption>
      <div className="p-5 sm:p-6">
        <ol className="grid gap-3 md:grid-cols-3">
          {PIPELINE_STEPS.map((step, index) => (
            <li
              key={step.id}
              className="relative flex gap-3 border border-border bg-paper px-4 py-4"
            >
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-paper-elevated"
                aria-hidden
              >
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-medium text-ink">{step.label}</p>
                {index < PIPELINE_STEPS.length - 1 ? (
                  <p className="mt-1 text-xs text-muted md:hidden">
                    Continues to next step →
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <svg
          className="mt-8 hidden h-auto w-full text-border-strong lg:block"
          viewBox="0 0 960 72"
          role="img"
          aria-label="Linear flow from original reference through lesson experience"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
          </defs>
          <line
            x1="24"
            y1="36"
            x2="936"
            y2="36"
            stroke="currentColor"
            strokeWidth="2"
            markerEnd="url(#arrow)"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <circle
              key={i}
              cx={24 + i * 114}
              cy="36"
              r="6"
              fill="var(--accent)"
            />
          ))}
        </svg>

        <ul className="mt-6 space-y-2 text-sm text-ink-soft">
          <li>High-fidelity image-to-image generation with prompt constraints</li>
          <li>Structured vision validation, retry behavior, and deterministic fallback transforms</li>
          <li>State-machine-based UI with Firebase persistence and storage</li>
          <li>Next.js API routes orchestrating OpenAI image generation</li>
        </ul>
      </div>
    </figure>
  );
}

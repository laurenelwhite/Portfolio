type ProcessStepsProps = {
  steps: readonly { title: string; description: string }[];
};

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 font-serif text-xl text-ink">{step.title}</h3>
          <p className="mt-2 text-sm text-ink-soft">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

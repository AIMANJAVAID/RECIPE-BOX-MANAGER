export default function Steps({ instructions = [] }) {
  if (!instructions.length) {
    return <p className="text-sm text-muted">No instructions yet.</p>;
  }

  const sorted = [...instructions].sort((a, b) => a.stepNumber - b.stepNumber);

  return (
    <ol className="space-y-4">
      {sorted.map((step) => (
        <li key={step.stepNumber} className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {step.stepNumber}
          </span>
          <p className="pt-1 text-sm leading-relaxed text-ink">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

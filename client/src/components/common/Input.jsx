export default function Input({
  label,
  error,
  className = '',
  as = 'input',
  ...props
}) {
  const Comp = as;
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="text-sm font-medium text-ink">{label}</span>}
      <Comp
        className={`w-full rounded-xl border bg-surface px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15 ${
          error ? 'border-secondary' : 'border-cream-dark'
        }`}
        {...props}
      />
      {error && <span className="text-xs text-secondary">{error}</span>}
    </label>
  );
}

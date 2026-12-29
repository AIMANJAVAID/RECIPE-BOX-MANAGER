export default function IngredientList({ ingredients = [] }) {
  if (!ingredients.length) {
    return <p className="text-sm text-muted">No ingredients listed.</p>;
  }

  return (
    <ul className="space-y-2">
      {ingredients.map((ing, i) => (
        <li
          key={`${ing.name}-${i}`}
          className="flex items-start justify-between gap-3 rounded-xl bg-cream/60 px-3 py-2.5 text-sm"
        >
          <span className="font-medium text-ink">{ing.name}</span>
          <span className="shrink-0 text-muted">
            {[ing.quantity, ing.unit].filter(Boolean).join(' ') || '—'}
          </span>
        </li>
      ))}
    </ul>
  );
}

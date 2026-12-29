import { Check } from 'lucide-react';

export default function ShoppingItem({ item, onToggle, onRemove }) {
  return (
    <li
      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
        item.purchased
          ? 'border-primary/20 bg-primary/5 opacity-70'
          : 'border-cream-dark bg-surface'
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(item)}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
          item.purchased
            ? 'border-primary bg-primary text-white'
            : 'border-cream-dark text-transparent'
        }`}
        aria-label={item.purchased ? 'Mark unpurchased' : 'Mark purchased'}
      >
        <Check className="h-3.5 w-3.5" />
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium ${item.purchased ? 'line-through text-muted' : 'text-ink'}`}>
          {item.name}
        </p>
        <p className="text-xs text-muted">
          {[item.quantity, item.unit].filter(Boolean).join(' ') || 'qty as needed'}
        </p>
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(item)}
          className="text-xs font-medium text-secondary hover:underline"
        >
          Remove
        </button>
      )}
    </li>
  );
}

import { Search } from 'lucide-react';
import Input from '../common/Input';

export default function FilterBar({
  filters,
  onChange,
  categories = [],
}) {
  const set = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="space-y-3 rounded-2xl border border-cream-dark bg-surface p-4 shadow-[var(--shadow-card)]">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={filters.q || ''}
          onChange={(e) => set('q', e.target.value)}
          placeholder="Search recipes, e.g. biryani, daal..."
          className="w-full rounded-xl border border-cream-dark bg-cream/40 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">Category</span>
          <select
            value={filters.category || ''}
            onChange={(e) => set('category', e.target.value)}
            className="rounded-xl border border-cream-dark bg-surface px-3 py-2.5 outline-none focus:border-primary"
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">Difficulty</span>
          <select
            value={filters.difficulty || ''}
            onChange={(e) => set('difficulty', e.target.value)}
            className="rounded-xl border border-cream-dark bg-surface px-3 py-2.5 outline-none focus:border-primary"
          >
            <option value="">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <Input
          label="Max prep (min)"
          type="number"
          min="0"
          value={filters.maxPrepTime || ''}
          onChange={(e) => set('maxPrepTime', e.target.value)}
          placeholder="e.g. 30"
        />
        <Input
          label="Ingredient"
          value={filters.ingredient || ''}
          onChange={(e) => set('ingredient', e.target.value)}
          placeholder="e.g. chicken"
        />
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { addDays, toDateInputValue } from '../../utils/format';

const MEALS = ['breakfast', 'lunch', 'dinner'];

export default function WeekGrid({ weekStart, mealPlans, onAdd, onRemove }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const findSlot = (date, mealType) =>
    mealPlans.filter(
      (m) => toDateInputValue(m.date) === toDateInputValue(date) && m.mealType === mealType
    );

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[720px] space-y-3">
        <div className="grid grid-cols-8 gap-2 text-center text-xs font-semibold uppercase tracking-wide text-muted">
          <div />
          {days.map((d) => (
            <div key={d.toISOString()}>
              <div>{d.toLocaleDateString(undefined, { weekday: 'short' })}</div>
              <div className="text-ink">{d.getDate()}</div>
            </div>
          ))}
        </div>
        {MEALS.map((meal) => (
          <div key={meal} className="grid grid-cols-8 gap-2">
            <div className="flex items-center text-sm font-semibold capitalize text-primary">
              {meal}
            </div>
            {days.map((d) => {
              const slots = findSlot(d, meal);
              return (
                <div
                  key={`${meal}-${d.toISOString()}`}
                  className="min-h-[88px] rounded-xl border border-cream-dark bg-surface p-1.5"
                >
                  {slots.map((slot) => (
                    <div
                      key={slot._id}
                      className="mb-1 rounded-lg bg-cream px-1.5 py-1 text-[11px] leading-snug"
                    >
                      <Link
                        to={`/recipes/${slot.recipeId?._id || slot.recipeId}`}
                        className="font-medium text-ink hover:text-primary"
                      >
                        {slot.recipeId?.title || 'Recipe'}
                      </Link>
                      <button
                        type="button"
                        className="ml-1 text-secondary"
                        onClick={() => onRemove(slot._id)}
                        aria-label="Remove meal"
                      >
                        <Trash2 className="inline h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => onAdd(toDateInputValue(d), meal)}
                    className="w-full rounded-lg py-1 text-[11px] font-medium text-muted hover:bg-cream hover:text-primary"
                  >
                    + Add
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

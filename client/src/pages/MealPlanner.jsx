import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import * as mealPlanService from '../services/mealPlanService';
import * as recipeService from '../services/recipeService';
import WeekGrid from '../components/planner/WeekGrid';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { addDays, startOfWeek, toDateInputValue } from '../utils/format';

export default function MealPlanner() {
  const toast = useToast();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [mealPlans, setMealPlans] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState('');
  const [notes, setNotes] = useState('');

  const range = useMemo(() => {
    const from = toDateInputValue(weekStart);
    const to = toDateInputValue(addDays(weekStart, 6));
    return { from, to };
  }, [weekStart]);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await mealPlanService.getMealPlans(range);
      setMealPlans(data.mealPlans || []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [range.from, range.to]);

  useEffect(() => {
    recipeService
      .getRecipes({ limit: 50 })
      .then(({ data }) => setRecipes(data.recipes || []))
      .catch(() => {});
  }, []);

  const openAdd = (date, mealType) => {
    setSelectedRecipe('');
    setNotes('');
    setModal({ date, mealType });
  };

  const save = async (e) => {
    e.preventDefault();
    if (!selectedRecipe) {
      toast.error('Select a recipe');
      return;
    }
    try {
      await mealPlanService.createMealPlan({
        date: modal.date,
        mealType: modal.mealType,
        recipeId: selectedRecipe,
        notes,
      });
      toast.success('Meal added');
      setModal(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Remove this planned meal?')) return;
    try {
      await mealPlanService.deleteMealPlan(id);
      toast.success('Removed');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-ink">Meal planner</h1>
          <p className="mt-1 text-muted">Plan breakfast, lunch, and dinner for the week.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setWeekStart(addDays(weekStart, -7))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setWeekStart(startOfWeek(new Date()))}>
            This week
          </Button>
          <Button variant="outline" size="sm" onClick={() => setWeekStart(addDays(weekStart, 7))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <p className="inline-flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-sm text-muted shadow-[var(--shadow-card)]">
        <CalendarDays className="h-4 w-4 text-primary" />
        {weekStart.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })} –{' '}
        {addDays(weekStart, 6).toLocaleDateString(undefined, {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })}
      </p>

      {loading ? (
        <Spinner />
      ) : (
        <div className="rounded-2xl border border-cream-dark bg-cream/40 p-3 shadow-[var(--shadow-card)] sm:p-4">
          <WeekGrid
            weekStart={weekStart}
            mealPlans={mealPlans}
            onAdd={openAdd}
            onRemove={remove}
          />
        </div>
      )}

      <Modal
        open={Boolean(modal)}
        onClose={() => setModal(null)}
        title={modal ? `Add ${modal.mealType} — ${modal.date}` : ''}
      >
        <form onSubmit={save} className="space-y-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Recipe</span>
            <select
              required
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              value={selectedRecipe}
              onChange={(e) => setSelectedRecipe(e.target.value)}
            >
              <option value="">Select a recipe</option>
              {recipes.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Notes</span>
            <textarea
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <Button type="submit" className="w-full">
            Add to plan
          </Button>
        </form>
      </Modal>
    </div>
  );
}

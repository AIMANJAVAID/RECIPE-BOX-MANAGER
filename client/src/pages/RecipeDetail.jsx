import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CalendarPlus, Heart, Pencil, ShoppingCart, Trash2, Clock, Users, Flame } from 'lucide-react';
import * as recipeService from '../services/recipeService';
import * as favoriteService from '../services/favoriteService';
import * as shoppingService from '../services/shoppingService';
import * as mealPlanService from '../services/mealPlanService';
import IngredientList from '../components/recipes/IngredientList';
import Steps from '../components/recipes/Steps';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { difficultyLabel, formatMinutes, toDateInputValue } from '../utils/format';

const placeholder =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=60';

export default function RecipeDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [planOpen, setPlanOpen] = useState(false);
  const [planForm, setPlanForm] = useState({
    date: toDateInputValue(new Date()),
    mealType: 'dinner',
    notes: '',
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await recipeService.getRecipe(id);
        setRecipe(data.recipe);
        setIsFavorite(Boolean(data.isFavorite));
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const isOwner = user && recipe && String(recipe.userId?._id || recipe.userId) === String(user.id);

  const toggleFavorite = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/recipes/${id}` } });
      return;
    }
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(id);
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await favoriteService.addFavorite(id);
        setIsFavorite(true);
        toast.success('Saved to favorites');
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const addToShopping = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/recipes/${id}` } });
      return;
    }
    try {
      await shoppingService.createFromRecipes({
        recipeIds: [id],
        name: `List for ${recipe.title}`,
      });
      toast.success('Ingredients added to a shopping list');
      navigate('/shopping');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const addToPlan = async (e) => {
    e.preventDefault();
    try {
      await mealPlanService.createMealPlan({
        ...planForm,
        recipeId: id,
      });
      toast.success('Added to meal plan');
      setPlanOpen(false);
      navigate('/planner');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const onDelete = async () => {
    if (!window.confirm('Delete this recipe permanently?')) return;
    try {
      await recipeService.deleteRecipe(id);
      toast.success('Recipe deleted');
      navigate('/my-recipes');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Spinner />;
  if (!recipe) {
    return (
      <div className="text-center">
        <p className="text-muted">Recipe not found.</p>
        <Link to="/discover" className="mt-4 inline-block text-primary hover:underline">
          Back to discover
        </Link>
      </div>
    );
  }

  const total = (recipe.preparationTime || 0) + (recipe.cookingTime || 0);

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-cream-dark bg-surface shadow-[var(--shadow-soft)]">
        <div className="aspect-[21/9] max-h-[360px] bg-cream-dark">
          <img
            src={recipe.image || placeholder}
            alt={recipe.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-4 p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              {recipe.category?.name && (
                <p className="text-sm font-semibold text-secondary">{recipe.category.name}</p>
              )}
              <h1 className="mt-1 text-3xl font-bold text-ink">{recipe.title}</h1>
              <p className="mt-2 max-w-2xl text-muted">{recipe.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant={isFavorite ? 'secondary' : 'outline'} onClick={toggleFavorite}>
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Saved' : 'Favorite'}
              </Button>
              {isAuthenticated && (
                <>
                  <Button variant="outline" onClick={() => setPlanOpen(true)}>
                    <CalendarPlus className="h-4 w-4" /> Plan
                  </Button>
                  <Button variant="outline" onClick={addToShopping}>
                    <ShoppingCart className="h-4 w-4" /> Shop
                  </Button>
                </>
              )}
              {isOwner && (
                <>
                  <Link to={`/recipes/${id}/edit`}>
                    <Button variant="ghost">
                      <Pencil className="h-4 w-4" /> Edit
                    </Button>
                  </Link>
                  <Button variant="ghost" onClick={onDelete} className="text-secondary">
                    <Trash2 className="h-4 w-4" /> Delete
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-3 py-2">
              <Clock className="h-4 w-4 text-secondary" /> Prep {formatMinutes(recipe.preparationTime)} · Cook{' '}
              {formatMinutes(recipe.cookingTime)} · Total {formatMinutes(total)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-3 py-2">
              <Users className="h-4 w-4 text-primary" /> {recipe.servings} servings
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-cream px-3 py-2">
              <Flame className="h-4 w-4 text-accent" /> {difficultyLabel(recipe.difficulty)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-cream-dark bg-surface p-5 shadow-[var(--shadow-card)]">
          <h2 className="mb-4 text-xl font-semibold text-ink">Ingredients</h2>
          <IngredientList ingredients={recipe.ingredients} />
        </section>
        <section className="rounded-2xl border border-cream-dark bg-surface p-5 shadow-[var(--shadow-card)]">
          <h2 className="mb-4 text-xl font-semibold text-ink">Instructions</h2>
          <Steps instructions={recipe.instructions} />
        </section>
      </div>

      <Modal open={planOpen} onClose={() => setPlanOpen(false)} title="Add to meal plan">
        <form onSubmit={addToPlan} className="space-y-4">
          <Input
            label="Date"
            type="date"
            required
            value={planForm.date}
            onChange={(e) => setPlanForm({ ...planForm, date: e.target.value })}
          />
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Meal</span>
            <select
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              value={planForm.mealType}
              onChange={(e) => setPlanForm({ ...planForm, mealType: e.target.value })}
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
          </label>
          <Input
            label="Notes"
            value={planForm.notes}
            onChange={(e) => setPlanForm({ ...planForm, notes: e.target.value })}
            placeholder="Optional"
          />
          <Button type="submit" className="w-full">
            Save to planner
          </Button>
        </form>
      </Modal>
    </div>
  );
}

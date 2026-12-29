import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Plus } from 'lucide-react';
import * as recipeService from '../services/recipeService';
import RecipeGrid from '../components/recipes/RecipeGrid';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';

export default function MyRecipes() {
  const toast = useToast();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await recipeService.getRecipes({ mine: true, limit: 50 });
        setRecipes(data.recipes || []);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-ink">My recipes</h1>
          <p className="mt-1 text-muted">Create and manage your personal collection.</p>
        </div>
        <Link to="/recipes/new">
          <Button>
            <Plus className="h-4 w-4" /> Add recipe
          </Button>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : recipes.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No recipes yet"
          description="Add your first dish — from masala omelette to Sunday biryani."
          actionLabel="Create recipe"
          onAction={() => {
            window.location.href = '/recipes/new';
          }}
        />
      ) : (
        <RecipeGrid recipes={recipes} />
      )}
    </div>
  );
}

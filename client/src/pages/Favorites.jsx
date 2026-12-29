import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import * as favoriteService from '../services/favoriteService';
import RecipeGrid from '../components/recipes/RecipeGrid';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function Favorites() {
  const toast = useToast();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await favoriteService.getFavorites();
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
      <div>
        <h1 className="text-3xl font-bold text-ink">Favorites</h1>
        <p className="mt-1 text-muted">Your saved cooking ideas in one place.</p>
      </div>
      {loading ? (
        <Spinner />
      ) : recipes.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Tap the heart on any recipe to save it here."
          actionLabel="Discover recipes"
          onAction={() => navigate('/discover')}
        />
      ) : (
        <RecipeGrid recipes={recipes} />
      )}
    </div>
  );
}

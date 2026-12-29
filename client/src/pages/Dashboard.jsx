import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Heart, Plus, Compass, CalendarDays } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import * as recipeService from '../services/recipeService';
import * as favoriteService from '../services/favoriteService';
import * as categoryService from '../services/categoryService';
import RecipeGrid from '../components/recipes/RecipeGrid';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';

export default function Dashboard() {
  const { user } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [recipesRes, favRes, catRes] = await Promise.all([
          recipeService.getRecipes({ limit: 6 }),
          favoriteService.getFavorites().catch(() => ({ data: { recipes: [] } })),
          categoryService.getCategories(),
        ]);
        setFeatured(recipesRes.data.recipes || []);
        setFavorites((favRes.data.recipes || []).slice(0, 3));
        setCategories(catRes.data.categories || []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark px-6 py-8 text-cream shadow-[var(--shadow-soft)]"
      >
        <p className="text-sm font-medium text-accent">Assalamualaikum</p>
        <h1 className="mt-1 text-3xl font-bold">Welcome, {user?.name?.split(' ')[0]}</h1>
        <p className="mt-2 max-w-lg text-cream/80">
          Plan tonight&apos;s dinner, revisit favorites, or add a new family recipe.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/recipes/new">
            <Button variant="accent" size="sm">
              <Plus className="h-4 w-4" /> New recipe
            </Button>
          </Link>
          <Link to="/discover">
            <Button
              variant="outline"
              size="sm"
              className="border-cream/30 bg-transparent text-cream hover:bg-white/10"
            >
              <Compass className="h-4 w-4" /> Discover
            </Button>
          </Link>
        </div>
      </motion.section>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { to: '/my-recipes', icon: BookOpen, label: 'My recipes' },
          { to: '/favorites', icon: Heart, label: 'Favorites' },
          { to: '/planner', icon: CalendarDays, label: 'Meal planner' },
          { to: '/discover', icon: Compass, label: 'Browse all' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex items-center gap-3 rounded-2xl border border-cream-dark bg-surface px-4 py-3 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-primary">
              <item.icon className="h-5 w-5" />
            </span>
            <span className="font-semibold text-ink">{item.label}</span>
          </Link>
        ))}
      </div>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-ink">Featured recipes</h2>
            <p className="text-sm text-muted">Fresh ideas from the community kitchen</p>
          </div>
          <Link to="/discover" className="text-sm font-semibold text-primary hover:underline">
            See all
          </Link>
        </div>
        {featured.length ? (
          <RecipeGrid recipes={featured} />
        ) : (
          <p className="rounded-2xl border border-dashed border-cream-dark bg-surface/70 p-8 text-center text-sm text-muted">
            No public recipes yet. Be the first to share one!
          </p>
        )}
      </section>

      {favorites.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-semibold text-ink">Your favorites</h2>
            <Link to="/favorites" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>
          <RecipeGrid recipes={favorites} />
        </section>
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold text-ink">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c._id}
              to={`/discover?category=${c._id}`}
              className="rounded-full border border-cream-dark bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:border-primary hover:text-primary"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

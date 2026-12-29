import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Flame, Users } from 'lucide-react';
import { difficultyLabel, formatMinutes } from '../../utils/format';

const placeholder =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=60';

export default function RecipeCard({ recipe }) {
  const total = (recipe.preparationTime || 0) + (recipe.cookingTime || 0);

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group overflow-hidden rounded-2xl border border-cream-dark bg-surface shadow-[var(--shadow-card)]"
    >
      <Link to={`/recipes/${recipe._id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
          <img
            src={recipe.image || placeholder}
            alt={recipe.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {recipe.category?.name && (
            <span className="absolute left-3 top-3 rounded-lg bg-surface/90 px-2.5 py-1 text-xs font-semibold text-primary backdrop-blur">
              {recipe.category.name}
            </span>
          )}
        </div>
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-1 text-base font-semibold text-ink">{recipe.title}</h3>
          <p className="line-clamp-2 text-sm text-muted">{recipe.description || 'A delicious homemade recipe.'}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-secondary" />
              {formatMinutes(total)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-accent" />
              {difficultyLabel(recipe.difficulty)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-primary" />
              {recipe.servings}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

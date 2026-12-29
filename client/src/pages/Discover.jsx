import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';
import * as recipeService from '../services/recipeService';
import * as categoryService from '../services/categoryService';
import FilterBar from '../components/recipes/FilterBar';
import RecipeGrid from '../components/recipes/RecipeGrid';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { Search } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Discover() {
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    q: '',
    category: searchParams.get('category') || '',
    difficulty: '',
    maxPrepTime: '',
    ingredient: '',
  });
  const debounced = useDebounce(filters);
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoryService
      .getCategories()
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setPage(1);
  }, [debounced]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 12 };
        Object.entries(debounced).forEach(([k, v]) => {
          if (v) params[k] = v;
        });
        const { data } = await recipeService.getRecipes(params);
        setRecipes(data.recipes || []);
        setPagination(data.pagination || { page: 1, pages: 1 });
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [debounced, page]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink">Discover recipes</h1>
        <p className="mt-1 text-muted">Find Pakistani favorites and everyday inspiration.</p>
      </div>

      <FilterBar filters={filters} onChange={setFilters} categories={categories} />

      {loading ? (
        <Spinner />
      ) : recipes.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No recipes found"
          description="Try clearing filters or be the first to add a public recipe."
        />
      ) : (
        <>
          <RecipeGrid recipes={recipes} />
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted">
                Page {pagination.page} of {pagination.pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= pagination.pages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

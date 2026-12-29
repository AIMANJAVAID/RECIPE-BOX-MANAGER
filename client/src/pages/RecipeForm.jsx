import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import * as recipeService from '../services/recipeService';
import * as categoryService from '../services/categoryService';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';

const emptyIngredient = () => ({ name: '', quantity: '', unit: '', category: 'Other' });
const emptyStep = (n) => ({ stepNumber: n, text: '' });

export default function RecipeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const toast = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    preparationTime: 15,
    cookingTime: 30,
    servings: 4,
    difficulty: 'easy',
    category: '',
    tags: '',
    visibility: 'public',
    ingredients: [emptyIngredient()],
    instructions: [emptyStep(1)],
  });

  useEffect(() => {
    categoryService.getCategories().then(({ data }) => setCategories(data.categories || []));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const { data } = await recipeService.getRecipe(id);
        const r = data.recipe;
        setForm({
          title: r.title || '',
          description: r.description || '',
          preparationTime: r.preparationTime || 0,
          cookingTime: r.cookingTime || 0,
          servings: r.servings || 2,
          difficulty: r.difficulty || 'easy',
          category: r.category?._id || r.category || '',
          tags: (r.tags || []).join(', '),
          visibility: r.visibility || 'public',
          ingredients: r.ingredients?.length ? r.ingredients : [emptyIngredient()],
          instructions: r.instructions?.length ? r.instructions : [emptyStep(1)],
        });
        setPreview(r.image || '');
      } catch (err) {
        toast.error(err.message);
        navigate('/my-recipes');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEdit]);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const updateIngredient = (index, key, value) => {
    const next = [...form.ingredients];
    next[index] = { ...next[index], [key]: value };
    setField('ingredients', next);
  };

  const updateStep = (index, text) => {
    const next = [...form.instructions];
    next[index] = { ...next[index], text };
    setField('instructions', next);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title.trim());
      fd.append('description', form.description);
      fd.append('preparationTime', String(form.preparationTime));
      fd.append('cookingTime', String(form.cookingTime));
      fd.append('servings', String(form.servings));
      fd.append('difficulty', form.difficulty);
      fd.append('visibility', form.visibility);
      if (form.category) fd.append('category', form.category);
      fd.append(
        'tags',
        JSON.stringify(
          form.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        )
      );
      fd.append(
        'ingredients',
        JSON.stringify(form.ingredients.filter((i) => i.name.trim()))
      );
      fd.append(
        'instructions',
        JSON.stringify(
          form.instructions
            .filter((s) => s.text.trim())
            .map((s, i) => ({ stepNumber: i + 1, text: s.text.trim() }))
        )
      );
      if (imageFile) fd.append('image', imageFile);

      if (isEdit) {
        await recipeService.updateRecipe(id, fd);
        toast.success('Recipe updated');
        navigate(`/recipes/${id}`);
      } else {
        const { data } = await recipeService.createRecipe(fd);
        toast.success('Recipe created');
        navigate(`/recipes/${data.recipe._id}`);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink">{isEdit ? 'Edit recipe' : 'Create recipe'}</h1>
        <p className="mt-1 text-muted">Share clear steps and locally available ingredients.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-cream-dark bg-surface p-5 shadow-[var(--shadow-card)] sm:p-8">
        <Input
          label="Title"
          required
          value={form.title}
          onChange={(e) => setField('title', e.target.value)}
          placeholder="e.g. Chicken Karahi"
        />
        <Input
          label="Description"
          as="textarea"
          rows={3}
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Prep (min)"
            type="number"
            min="0"
            value={form.preparationTime}
            onChange={(e) => setField('preparationTime', e.target.value)}
          />
          <Input
            label="Cook (min)"
            type="number"
            min="0"
            value={form.cookingTime}
            onChange={(e) => setField('cookingTime', e.target.value)}
          />
          <Input
            label="Servings"
            type="number"
            min="1"
            value={form.servings}
            onChange={(e) => setField('servings', e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Difficulty</span>
            <select
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              value={form.difficulty}
              onChange={(e) => setField('difficulty', e.target.value)}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Category</span>
            <select
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              value={form.category}
              onChange={(e) => setField('category', e.target.value)}
            >
              <option value="">Select</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Visibility</span>
            <select
              className="rounded-xl border border-cream-dark px-3 py-2.5"
              value={form.visibility}
              onChange={(e) => setField('visibility', e.target.value)}
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </label>
        </div>

        <Input
          label="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setField('tags', e.target.value)}
          placeholder="spicy, chicken, weekend"
        />

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium">Recipe image</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setImageFile(file || null);
              if (file) setPreview(URL.createObjectURL(file));
            }}
            className="rounded-xl border border-cream-dark px-3 py-2"
          />
          {preview && (
            <img src={preview} alt="Preview" className="mt-2 h-40 w-full rounded-xl object-cover" />
          )}
          {!import.meta.env.VITE_HAS_CLOUDINARY && (
            <span className="text-xs text-muted">
              Image upload requires Cloudinary credentials on the server.
            </span>
          )}
        </label>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink">Ingredients</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setField('ingredients', [...form.ingredients, emptyIngredient()])}
            >
              <Plus className="h-4 w-4" /> Add
            </Button>
          </div>
          {form.ingredients.map((ing, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <Input
                  placeholder="Name"
                  value={ing.name}
                  onChange={(e) => updateIngredient(i, 'name', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  placeholder="Qty"
                  value={ing.quantity}
                  onChange={(e) => updateIngredient(i, 'quantity', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  placeholder="Unit"
                  value={ing.unit}
                  onChange={(e) => updateIngredient(i, 'unit', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  placeholder="Category"
                  value={ing.category}
                  onChange={(e) => updateIngredient(i, 'category', e.target.value)}
                />
              </div>
              <div className="flex items-end sm:col-span-1">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-secondary"
                  onClick={() =>
                    setField(
                      'ingredients',
                      form.ingredients.filter((_, idx) => idx !== i)
                    )
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink">Instructions</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setField('instructions', [
                  ...form.instructions,
                  emptyStep(form.instructions.length + 1),
                ])
              }
            >
              <Plus className="h-4 w-4" /> Add step
            </Button>
          </div>
          {form.instructions.map((step, i) => (
            <div key={i} className="flex gap-2">
              <span className="mt-2.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {i + 1}
              </span>
              <Input
                as="textarea"
                rows={2}
                className="flex-1"
                value={step.text}
                onChange={(e) => updateStep(i, e.target.value)}
                placeholder="Describe this step..."
              />
              <Button
                type="button"
                variant="ghost"
                className="text-secondary"
                onClick={() =>
                  setField(
                    'instructions',
                    form.instructions.filter((_, idx) => idx !== i)
                  )
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Update recipe' : 'Create recipe'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

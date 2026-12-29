import { useEffect, useMemo, useState } from 'react';
import { Plus, ShoppingCart, Trash2 } from 'lucide-react';
import * as shoppingService from '../services/shoppingService';
import CategoryGroup from '../components/shopping/CategoryGroup';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { useToast } from '../context/ToastContext';

export default function Shopping() {
  const toast = useToast();
  const [lists, setLists] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('Weekly groceries');
  const [itemForm, setItemForm] = useState({
    name: '',
    quantity: '',
    unit: '',
    category: 'Other',
  });

  const active = useMemo(
    () => lists.find((l) => l._id === activeId) || lists[0] || null,
    [lists, activeId]
  );

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await shoppingService.getShoppingLists();
      const next = data.lists || [];
      setLists(next);
      if (!activeId && next[0]) setActiveId(next[0]._id);
      if (activeId && !next.find((l) => l._id === activeId) && next[0]) {
        setActiveId(next[0]._id);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = useMemo(() => {
    if (!active) return {};
    return active.items.reduce((acc, item) => {
      const key = item.category || 'Other';
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  }, [active]);

  const createList = async (e) => {
    e.preventDefault();
    try {
      const { data } = await shoppingService.createShoppingList({ name: newName });
      toast.success('List created');
      setCreateOpen(false);
      setActiveId(data.list._id);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const addItem = async (e) => {
    e.preventDefault();
    if (!active || !itemForm.name.trim()) return;
    try {
      const items = [
        ...active.items.map((i) => ({
          name: i.name,
          quantity: i.quantity,
          unit: i.unit,
          category: i.category,
          purchased: i.purchased,
          recipeId: i.recipeId,
        })),
        { ...itemForm, purchased: false },
      ];
      const { data } = await shoppingService.updateShoppingList(active._id, { items });
      setLists((prev) => prev.map((l) => (l._id === data.list._id ? data.list : l)));
      setItemForm({ name: '', quantity: '', unit: '', category: 'Other' });
      toast.success('Item added');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggle = async (item) => {
    try {
      const { data } = await shoppingService.toggleItem(active._id, item._id);
      setLists((prev) => prev.map((l) => (l._id === data.list._id ? data.list : l)));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const removeItem = async (item) => {
    try {
      const items = active.items
        .filter((i) => i._id !== item._id)
        .map((i) => ({
          name: i.name,
          quantity: i.quantity,
          unit: i.unit,
          category: i.category,
          purchased: i.purchased,
          recipeId: i.recipeId,
        }));
      const { data } = await shoppingService.updateShoppingList(active._id, { items });
      setLists((prev) => prev.map((l) => (l._id === data.list._id ? data.list : l)));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteList = async () => {
    if (!active || !window.confirm('Delete this shopping list?')) return;
    try {
      await shoppingService.deleteShoppingList(active._id);
      toast.success('List deleted');
      setActiveId(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-ink">Shopping lists</h1>
          <p className="mt-1 text-muted">Track ingredients and mark items as you shop.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" /> New list
        </Button>
      </div>

      {lists.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="No shopping lists"
          description="Create a list or add ingredients from a recipe detail page."
          actionLabel="Create list"
          onAction={() => setCreateOpen(true)}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="space-y-2">
            {lists.map((list) => (
              <button
                key={list._id}
                type="button"
                onClick={() => setActiveId(list._id)}
                className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                  active?._id === list._id
                    ? 'bg-primary text-white'
                    : 'bg-surface text-ink hover:bg-cream'
                }`}
              >
                {list.name}
                <span className="mt-0.5 block text-xs opacity-70">{list.items.length} items</span>
              </button>
            ))}
          </aside>

          {active && (
            <div className="space-y-5 rounded-2xl border border-cream-dark bg-surface p-5 shadow-[var(--shadow-card)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-ink">{active.name}</h2>
                  <p className="text-sm text-muted">
                    {active.items.filter((i) => i.purchased).length}/{active.items.length} purchased
                  </p>
                </div>
                <Button variant="ghost" className="text-secondary" onClick={deleteList}>
                  <Trash2 className="h-4 w-4" /> Delete list
                </Button>
              </div>

              <form onSubmit={addItem} className="grid gap-2 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <Input
                    placeholder="Item name"
                    value={itemForm.name}
                    onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    placeholder="Qty"
                    value={itemForm.quantity}
                    onChange={(e) => setItemForm({ ...itemForm, quantity: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    placeholder="Unit"
                    value={itemForm.unit}
                    onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    placeholder="Category"
                    value={itemForm.category}
                    onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full">
                    Add
                  </Button>
                </div>
              </form>

              <div className="space-y-6">
                {Object.keys(grouped).length === 0 ? (
                  <p className="text-sm text-muted">This list is empty. Add items above.</p>
                ) : (
                  Object.entries(grouped).map(([category, items]) => (
                    <CategoryGroup
                      key={category}
                      category={category}
                      items={items}
                      onToggle={toggle}
                      onRemove={removeItem}
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New shopping list">
        <form onSubmit={createList} className="space-y-4">
          <Input
            label="List name"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Button type="submit" className="w-full">
            Create
          </Button>
        </form>
      </Modal>
    </div>
  );
}

import ShoppingItem from './ShoppingItem';

export default function CategoryGroup({ category, items, onToggle, onRemove }) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">{category}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <ShoppingItem
            key={item._id}
            item={item}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </section>
  );
}

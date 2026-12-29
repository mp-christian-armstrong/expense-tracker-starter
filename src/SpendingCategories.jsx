import { categoryIcons } from './categories'
import { formatAmount } from './format'

function SpendingCategories({ transactions }) {
  const totals = {};
  for (const t of transactions) {
    if (t.type === "expense") {
      totals[t.category] = (totals[t.category] ?? 0) + t.amount;
    }
  }

  const data = Object.entries(totals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  const totalSpending = data.reduce((sum, d) => sum + d.total, 0);

  return (
    <section className="panel spending-categories">
      <h2>Spending</h2>
      {data.length === 0 ? (
        <p className="empty">No expenses yet.</p>
      ) : (
        <ul className="category-grid">
          {data.map(({ category, total }) => (
            <li key={category} className="category-tile">
              <span className="category-tile-top">
                <span aria-hidden="true">{categoryIcons[category]}</span>
                {totalSpending > 0 && (
                  <span className="category-share">{Math.round((total / totalSpending) * 100)}%</span>
                )}
              </span>
              <strong>{formatAmount(total)}</strong>
              <span className="category-name">{category}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SpendingCategories

import { formatAmount } from './format'

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <dl className="summary">
      <div className="summary-balance">
        <dt>Balance</dt>
        <dd>{formatAmount(balance)}</dd>
      </div>
      <div>
        <dt><span className="summary-dot income" />Income</dt>
        <dd>{formatAmount(totalIncome)}</dd>
      </div>
      <div>
        <dt><span className="summary-dot expense" />Expenses</dt>
        <dd>{formatAmount(totalExpenses)}</dd>
      </div>
    </dl>
  );
}

export default Summary

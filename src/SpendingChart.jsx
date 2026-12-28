import { Bar, BarChart, LabelList, Tooltip, XAxis, YAxis } from 'recharts'
import { formatAmount } from './format'

const ROW_HEIGHT = 40;

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

function SpendingChart({ transactions }) {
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

  const formatTooltip = (value) => {
    const share = totalSpending > 0 ? ` (${Math.round((value / totalSpending) * 100)}%)` : "";
    return [`${formatAmount(value)}${share}`, "Spent"];
  };

  return (
    <section className="panel spending-chart">
      <h2>Spending by category</h2>
      {data.length === 0 ? (
        <p className="empty">No expenses yet.</p>
      ) : (
        <BarChart
          responsive
          layout="vertical"
          data={data}
          style={{ width: '100%', height: data.length * ROW_HEIGHT }}
          margin={{ top: 0, right: 72, bottom: 0, left: 0 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="category"
            tickFormatter={capitalize}
            width={96}
            interval={0}
            axisLine={{ stroke: 'var(--line)' }}
            tickLine={false}
            tick={{ fill: 'var(--ink-muted)', fontSize: 14 }}
          />
          <Tooltip
            formatter={formatTooltip}
            cursor={{ fill: 'var(--bg)' }}
            contentStyle={{ border: '1px solid var(--line)', borderRadius: 8, boxShadow: '0 4px 16px rgb(23 33 30 / 0.12)' }}
            itemStyle={{ color: 'var(--ink)' }}
          />
          <Bar dataKey="total" fill="var(--expense)" maxBarSize={18} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="total" position="right" formatter={formatAmount} fill="var(--ink)" fontSize={14} />
          </Bar>
        </BarChart>
      )}
    </section>
  );
}

export default SpendingChart

import { Bar, BarChart, LabelList, Tooltip, XAxis, YAxis } from 'recharts'

const ROW_HEIGHT = 40;

const formatAmount = (value) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger' });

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
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="chart-empty">No expenses yet.</p>
      ) : (
        <BarChart
          responsive
          layout="vertical"
          data={data}
          style={{ width: '100%', height: data.length * ROW_HEIGHT }}
          margin={{ top: 0, right: 80, bottom: 0, left: 0 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="category"
            width={100}
            interval={0}
            axisLine={{ stroke: '#ddd' }}
            tickLine={false}
            tick={{ fill: '#666', fontSize: 13 }}
          />
          <Tooltip
            formatter={formatTooltip}
            cursor={{ fill: '#f5f5f5' }}
            itemStyle={{ color: '#333' }}
          />
          <Bar dataKey="total" fill="#257de0" maxBarSize={20} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="total" position="right" formatter={formatAmount} fill="#333" fontSize={13} />
          </Bar>
        </BarChart>
      )}
    </div>
  );
}

export default SpendingChart

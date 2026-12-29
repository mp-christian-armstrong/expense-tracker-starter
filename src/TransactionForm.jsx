import { useState } from 'react'
import { categories } from './categories'

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanDescription = description.trim().replace(/\s+/g, " ");
    if (!cleanDescription || !amount) return;

    const newTransaction = {
      id: Date.now(),
      description: cleanDescription,
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    };

    onAdd(newTransaction);
    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <section className="panel add-transaction">
      <h2>Add transaction</h2>
      <form onSubmit={handleSubmit}>
        <fieldset className="type-toggle">
          <legend className="visually-hidden">Type</legend>
          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={type === "expense"}
              onChange={(e) => setType(e.target.value)}
            />
            Expense
          </label>
          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={type === "income"}
              onChange={(e) => setType(e.target.value)}
            />
            Income
          </label>
        </fieldset>
        <label className="field field-wide">
          <span>Description</span>
          <input
            className="control"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Amount ($)</span>
          <input
            className="control"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Category</span>
          <select className="control" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <button className="submit-btn" type="submit">Add transaction</button>
      </form>
    </section>
  );
}

export default TransactionForm

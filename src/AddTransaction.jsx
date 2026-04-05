import { useContext, useState } from "react";
import { AppContext } from "./context/AppContext";

export default function AddTransaction() {
  const { role, transactions, setTransactions } = useContext(AppContext);
  const [form, setForm] = useState({ amount:"", category:"", type:"expense" });

  if (role !== "admin") return null;

  const add = () => {
    if (!form.amount || !form.category.trim()) return;

    setTransactions([...transactions,{
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: Number(form.amount),
      category: form.category.trim(),
      type: form.type
    }]);

    setForm({ amount: "", category: "", type: "expense" });
  };

  return (
    <section className="section-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Action</p>
          <h3>Add Transaction</h3>
        </div>
      </div>

      <div className="form-grid">
        <input
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button onClick={add}>Save Transaction</button>
      </div>
    </section>
  );
}

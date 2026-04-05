import { useContext } from "react";
import { AppContext } from "./context/AppContext";

export default function TransactionTable() {
  const { transactions, search, setSearch } = useContext(AppContext);

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section-card">
      <div className="section-heading transaction-heading">
        <div>
          <p className="eyebrow">Activity</p>
          <h3>Transactions</h3>
        </div>
        <input
          className="search-input"
          placeholder="Search category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td>₹{t.amount}</td>
                <td>
                  <span className={`pill ${t.type === "income" ? "income" : "expense"}`}>
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Insights({ data }) {
  const expenses = data.filter((item) => item.type === "expense");
  const max = expenses.reduce(
    (topItem, item) => (item.amount > topItem.amount ? item : topItem),
    expenses[0] ?? { amount: 0, category: "N/A" }
  );
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalIncome = data
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="insight">
      <p className="eyebrow">Insight</p>
      <h3>Smart highlights</h3>
      <div className="insight-list">
        <div className="insight-item">
          <span>Top spending</span>
          <strong>₹{max.amount}</strong>
          <small>{max.category}</small>
        </div>
        <div className="insight-item">
          <span>Total income</span>
          <strong>₹{totalIncome}</strong>
          <small>Across all recorded transactions</small>
        </div>
        <div className="insight-item">
          <span>Total expense</span>
          <strong>₹{totalExpense}</strong>
          <small>Current outgoing value</small>
        </div>
      </div>
    </section>
  );
}

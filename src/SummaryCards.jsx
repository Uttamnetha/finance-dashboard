export default function SummaryCards({ income, expense, balance }) {
  const cards = [
    { label: "Total Income", value: income, tone: "income-card" },
    { label: "Total Expenses", value: expense, tone: "expense-card" },
    { label: "Available Balance", value: balance, tone: "balance-card" },
  ];

  return (
    <div className="cards">
      {cards.map((card) => (
        <div key={card.label} className={`card ${card.tone}`}>
          <p>{card.label}</p>
          <h2>₹{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

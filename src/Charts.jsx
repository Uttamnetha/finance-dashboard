export default function Charts({ data }) {
  const maxAmount = Math.max(...data.map((item) => item.amount), 1);

  return (
    <section className="section-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Visuals</p>
          <h3>Spending and income distribution</h3>
        </div>
      </div>

      <div className="chart-grid">
      <div className="chart-box">
        <h3>Amounts</h3>
        <div className="bar-list">
          {data.map((item) => (
            <div key={item.id} className="bar-row">
              <div className="bar-meta">
                <span>{item.category}</span>
                <span>₹{item.amount}</span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${item.type}`}
                  style={{
                    width: `${(item.amount / maxAmount) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-box">
        <h3>Breakdown</h3>
        <div className="breakdown-list">
          {data.map((item) => (
            <div key={`${item.id}-legend`} className="breakdown-row">
              <span>
                {item.category} ({item.type})
              </span>
              <strong>{Math.round((item.amount / maxAmount) * 100)}%</strong>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Layout from "./ Layout";
import SummaryCards from "./SummaryCards";
import Charts from "./Charts";
import TransactionTable from "./TransactionTable";
import AddTransaction from "./AddTransaction";
import Insights from "./Insights";
import RoleSwitcher from "./RoleSwitcher";

export default function Dashboard() {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  const balance = income - expense;
  const latestTransaction = transactions[transactions.length - 1];

  return (
    <Layout>
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Keep your cash flow readable at a glance</h2>
          <p className="hero-copy">
            Review balance trends, scan recent activity, and switch access
            modes without losing context.
          </p>
        </div>

        <div className="hero-actions">
          <RoleSwitcher />
          <div className="hero-stat">
            <span>Net balance</span>
            <strong>₹{balance}</strong>
            <small>
              Latest activity: {latestTransaction?.category ?? "No transactions"}
            </small>
          </div>
        </div>
      </section>

      <SummaryCards income={income} expense={expense} balance={balance} />

      <section className="dashboard-grid">
        <div className="dashboard-main">
          <Charts data={transactions} />
          <TransactionTable />
        </div>

        <aside className="dashboard-side">
          <Insights data={transactions} />
          <AddTransaction />
        </aside>
      </section>
    </Layout>
  );
}

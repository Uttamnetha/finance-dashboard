export default function Layout({ children }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand-block">
          <p className="eyebrow">Finance OS</p>
          <h2>FinDash</h2>
          <p className="brand-copy">
            Track cash flow, review activity, and manage decisions from one
            focused workspace.
          </p>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-item active">Dashboard</div>
          <div className="nav-item">Analytics</div>
          <div className="nav-item">Settings</div>
        </nav>

        <div className="sidebar-note">
          <p>Snapshot</p>
          <strong>Daily financial visibility for your team.</strong>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1>Financial Dashboard</h1>
          </div>
          <p className="topbar-copy">
            A cleaner view of income, expenses, trends, and transaction activity.
          </p>
        </div>
        <div className="container">{children}</div>
      </main>
    </div>
  );
}

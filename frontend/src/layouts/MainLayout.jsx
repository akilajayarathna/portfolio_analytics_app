import { NavLink, Outlet } from "react-router-dom";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-title">Portfolio Analytics</div>
        <nav>
          <div className="nav-section-label">Insights</div>
          <NavLink to="/insights/total-return" className="nav-link">Total Return</NavLink>
          <NavLink to="/insights/yearly-returns" className="nav-link">Yearly Returns</NavLink>
          <NavLink to="/insights/volatility" className="nav-link">Volatility</NavLink>
          <NavLink to="/insights/sharpe-ratio" className="nav-link">Sharpe Ratio</NavLink>
          <NavLink to="/insights/max-drawdown" className="nav-link">Max Drawdown</NavLink>
          <NavLink to="/insights/moving-average" className="nav-link">Moving Average</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
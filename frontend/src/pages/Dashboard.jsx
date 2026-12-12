import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API } from "../api";

const ICONS = {
  Food: "🍔",
  Travel: "✈️",
  Shopping: "🛍️",
  Bills: "💡",
  Other: "📦",
};

const COLORS = {
  Food: "#f59e0b",
  Travel: "#0ea5e9",
  Shopping: "#ec4899",
  Bills: "#ef4444",
  Other: "#6b7280",
};

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get(API).then((res) => setExpenses(res.data)).catch(() => {});
  }, []);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const now = new Date();
  const monthTotal = expenses
    .filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, e) => s + e.amount, 0);

  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const top = sorted[0];

  return (
    <div>
      <div className="hero mb-4">
        <div>
          <p className="mb-1">Welcome back 👋</p>
          <h2>Track every rupee, smartly.</h2>
          <div className="big">₹{total}</div>
          <small>Total spent so far</small>
          <div className="mt-3">
            <Link to="/add" className="btn btn-light fw-semibold me-2">+ Add Expense</Link>
            <Link to="/summary" className="btn btn-outline-light">View Summary</Link>
          </div>
        </div>

        <svg width="170" height="150" viewBox="0 0 170 150" className="d-none d-md-block">
          <rect x="20" y="40" width="130" height="85" rx="16" fill="#fff" opacity="0.95" />
          <rect x="20" y="55" width="130" height="18" fill="#c7d2fe" />
          <rect x="100" y="85" width="40" height="26" rx="8" fill="#4f46e5" />
          <circle cx="120" cy="98" r="5" fill="#fff" />
          <rect x="35" y="88" width="45" height="8" rx="4" fill="#e0e7ff" />
          <rect x="35" y="102" width="30" height="8" rx="4" fill="#e0e7ff" />
          <circle cx="140" cy="30" r="16" fill="#fde68a" />
          <text x="140" y="37" textAnchor="middle" fontSize="20" fill="#b45309" fontWeight="700">₹</text>
          <circle cx="40" cy="28" r="9" fill="#fbcfe8" />
        </svg>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4 col-12">
          <div className="card stat-card p-3" style={{ background: "linear-gradient(135deg,#059669,#10b981)" }}>
            <div className="stat-icon">📅</div>
            <small>This Month</small>
            <h4>₹{monthTotal}</h4>
          </div>
        </div>
        <div className="col-md-4 col-6">
          <div className="card stat-card p-3" style={{ background: "linear-gradient(135deg,#f59e0b,#fbbf24)" }}>
            <div className="stat-icon">🏆</div>
            <small>Top Category</small>
            <h4>{top ? top[0] : "-"}</h4>
          </div>
        </div>
        <div className="col-md-4 col-6">
          <div className="card stat-card p-3" style={{ background: "linear-gradient(135deg,#ef4444,#f87171)" }}>
            <div className="stat-icon">🧾</div>
            <small>Transactions</small>
            <h4>{expenses.length}</h4>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-5">
          <div className="card p-3 h-100">
            <h5 className="mb-3">Spending by Category</h5>
            {sorted.length === 0 && <p className="text-muted">No data yet.</p>}
            {sorted.map(([cat, sum]) => (
              <div className="mb-3" key={cat}>
                <div className="d-flex justify-content-between">
                  <span>{ICONS[cat] || "📦"} {cat}</span>
                  <strong>₹{sum}</strong>
                </div>
                <div className="progress" style={{ height: 8 }}>
                  <div
                    className="progress-bar"
                    style={{ width: `${(sum / total) * 100}%`, background: COLORS[cat] || "#6b7280" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-7">
          <div className="card p-3 h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0">Recent Expenses</h5>
              <Link to="/expenses" className="small">View all →</Link>
            </div>
            {expenses.length === 0 && <p className="text-muted mt-2">No expenses yet.</p>}
            {expenses.slice(0, 5).map((e) => (
              <div key={e._id} className="d-flex align-items-center py-2 border-bottom">
                <div className="avatar">{ICONS[e.category] || "📦"}</div>
                <div className="flex-grow-1">
                  <strong>{e.title}</strong>
                  <br />
                  <small className="text-muted">
                    {e.category} • {new Date(e.date).toLocaleDateString("en-IN")}
                  </small>
                </div>
                <strong>₹{e.amount}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
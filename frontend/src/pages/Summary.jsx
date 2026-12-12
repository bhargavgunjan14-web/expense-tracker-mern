import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { API } from "../api";

const COLORS = ["#4f46e5", "#059669", "#f59e0b", "#ef4444", "#8b5cf6"];

function Summary() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get(API).then((res) => setExpenses(res.data)).catch(() => {});
  }, []);

  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  const data = Object.entries(totals).map(([name, value]) => ({ name, value }));
  const grand = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="row g-3">
      <div className="col-md-7">
        <div className="card p-3">
          <h4>Spending by Category</h4>
          {data.length === 0 && <p className="text-muted">No data yet.</p>}
          {data.length > 0 && (
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={data} dataKey="value" nameKey="name" outerRadius={110} label>
                    {data.map((d, i) => (
                      <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="col-md-5">
        <div className="card p-3">
          <h4>Category Totals</h4>
          <ul className="list-group list-group-flush">
            {data.map((d) => (
              <li key={d.name} className="list-group-item d-flex justify-content-between">
                <span>{d.name}</span>
                <strong>₹{d.value}</strong>
              </li>
            ))}
          </ul>
          <h5 className="mt-3 text-end">Grand Total: ₹{grand}</h5>
        </div>
      </div>
    </div>
  );
}

export default Summary;
import { useState, useEffect } from "react";
import axios from "axios";

function Summary() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/expenses")
      .then((res) => setExpenses(res.data))
      .catch((err) => console.log(err));
  }, []);

  const totals = {};
  expenses.forEach((exp) => {
    totals[exp.category] = (totals[exp.category] || 0) + exp.amount;
  });

  const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);

  return (
    <div className="card">
      <h2>Summary by category</h2>
      {grandTotal === 0 && <p className="muted">No data yet.</p>}

      {Object.entries(totals).map(([cat, sum]) => (
        <div className="bar-row" key={cat}>
          <strong>{cat}</strong>: ₹{sum}
          <div className="bar" style={{ width: `${(sum / grandTotal) * 100}%` }} />
        </div>
      ))}

      {grandTotal > 0 && <p className="total">Grand total: ₹{grandTotal}</p>}
    </div>
  );
}

export default Summary;
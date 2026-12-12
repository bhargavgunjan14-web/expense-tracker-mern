import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API, CATEGORIES } from "../api";

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    axios.get(API).then((res) => setExpenses(res.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this expense?")) {
      axios.delete(`${API}/${id}`).then(load);
    }
  };

  const visible = expenses
    .filter((e) => filter === "All" || e.category === filter)
    .filter((e) => e.title.toLowerCase().includes(search.toLowerCase()));

  const total = visible.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="card p-3">
      <h4 className="mb-3">All Expenses</h4>

      <div className="row g-2 mb-3">
        <div className="col-md-6">
          <input className="form-control" placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <Link to="/add" className="btn btn-primary w-100">+ Add</Link>
        </div>
      </div>

      {loading && <p className="text-muted">Loading...</p>}

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((e) => (
              <tr key={e._id}>
                <td>{e.title}</td>
                <td><span className="badge bg-secondary">{e.category}</span></td>
                <td>{new Date(e.date).toLocaleDateString("en-IN")}</td>
                <td>₹{e.amount}</td>
                <td className="text-end">
                  <Link to={`/edit/${e._id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(e._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!loading && visible.length === 0 && <p className="text-muted text-center">No expenses found.</p>}
      <h5 className="text-end">Total: ₹{total}</h5>
    </div>
  );
}

export default ExpenseList;
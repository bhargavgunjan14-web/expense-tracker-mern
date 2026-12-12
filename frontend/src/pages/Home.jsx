import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/expenses";
const CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Other"];

function Home() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadExpenses = () => {
    axios
      .get(API)
      .then((res) => {
        setExpenses(res.data);
        setError("");
      })
.catch(() => setError("Unable to connect to the server. Please try again."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setEditingId(null);
  };

  // Add ya Edit (dono yahin se)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) {
      setError("Please enter a valid title and amount.");
      return;
    }
    const data = { title: title.trim(), amount: Number(amount), category };

    const request = editingId
      ? axios.put(`${API}/${editingId}`, data)
      : axios.post(API, data);

    request
      .then(() => {
        resetForm();
        setError("");
        loadExpenses();
      })
     .catch(() => setError("Could not save the expense. Please try again."));
  };

  const handleEdit = (exp) => {
    setEditingId(exp._id);
    setTitle(exp.title);
    setAmount(exp.amount);
    setCategory(exp.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    axios
      .delete(`${API}/${id}`)
      .then(() => loadExpenses())
      .catch(() => setError("Could not save the expense. Please try again."));
  };

  const visible =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  const total = visible.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <div className="card total">Total spent: ₹{total}</div>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input
            placeholder="Title (e.g. Lunch)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button type="submit">{editingId ? "Update" : "Add"}</button>
          {editingId && (
            <button type="button" className="cancel" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
        {error && <p className="error">{error}</p>}
      </div>

      <div className="card">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        {loading && <p className="muted">Loading...</p>}
        {!loading && visible.length === 0 && (
          <p className="muted">No expenses yet.</p>
        )}

        {visible.map((exp) => (
          <div className="item" key={exp._id}>
            <div>
              <strong>{exp.title}</strong> - ₹{exp.amount}
              <br />
              <small>
                {exp.category} • {new Date(exp.date).toLocaleDateString("en-IN")}
              </small>
            </div>
            <div className="actions">
              <button className="edit" onClick={() => handleEdit(exp)}>
                Edit
              </button>
              <button className="delete" onClick={() => handleDelete(exp._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
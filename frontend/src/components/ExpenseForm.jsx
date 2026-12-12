import { useState } from "react";
import { CATEGORIES } from "../api";

function ExpenseForm({ initial, onSubmit, buttonText }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [amount, setAmount] = useState(initial?.amount || "");
  const [category, setCategory] = useState(initial?.category || "Food");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) {
      setError("Please enter a valid title and amount.");
      return;
    }
    onSubmit({ title: title.trim(), amount: Number(amount), category });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Lunch" />
      </div>
      <div className="mb-3">
        <label className="form-label">Amount (₹)</label>
        <input type="number" className="form-control" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 150" />
      </div>
      <div className="mb-3">
        <label className="form-label">Category</label>
        <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <button type="submit" className="btn btn-primary w-100">{buttonText}</button>
    </form>
  );
}

export default ExpenseForm;
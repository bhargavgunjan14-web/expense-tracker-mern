import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../api";
import ExpenseForm from "../components/ExpenseForm";

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);

  useEffect(() => {
    axios.get(`${API}/${id}`).then((res) => setExpense(res.data)).catch(() => {});
  }, [id]);

  const handleUpdate = (data) => {
    axios.put(`${API}/${id}`, data).then(() => navigate("/expenses")).catch(() => alert("Could not update the expense."));
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h4 className="mb-3">Edit Expense</h4>
          {expense ? (
            <ExpenseForm initial={expense} onSubmit={handleUpdate} buttonText="Update Expense" />
          ) : (
            <p className="text-muted">Loading...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditExpense;
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import ExpenseForm from "../components/ExpenseForm";

function AddExpense() {
  const navigate = useNavigate();

  const handleAdd = (data) => {
    axios.post(API, data).then(() => navigate("/expenses")).catch(() => alert("Could not save the expense."));
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h4 className="mb-3">Add Expense</h4>
          <ExpenseForm onSubmit={handleAdd} buttonText="Save Expense" />
        </div>
      </div>
    </div>
  );
}

export default AddExpense;
import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import ExpenseList from "./pages/ExpenseList";
import EditExpense from "./pages/EditExpense";
import Summary from "./pages/Summary";

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-primary mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">💰 Expense Tracker</span>
          <div className="navbar-nav">
            <NavLink to="/" end className="nav-link">Dashboard</NavLink>
            <NavLink to="/add" className="nav-link">Add</NavLink>
            <NavLink to="/expenses" className="nav-link">Expenses</NavLink>
            <NavLink to="/summary" className="nav-link">Summary</NavLink>
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddExpense />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/edit/:id" element={<EditExpense />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
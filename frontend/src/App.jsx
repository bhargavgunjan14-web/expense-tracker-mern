import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Summary from "./pages/Summary";

function App() {
  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/summary">Summary</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </div>
  );
}

export default App;
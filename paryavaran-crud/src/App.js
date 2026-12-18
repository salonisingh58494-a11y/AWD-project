import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AdminPanel from "./Components/AdminPanel";
import UserPanel from "./Components/UserPanel";

function App() {
  return (
    <Router>
      <nav style={{ background: "#2e7d32", padding: "10px" }}>
        <Link to="/admin" style={{ color: "white", marginRight: "20px" }}>Admin Panel</Link>
        <Link to="/user" style={{ color: "white" }}>User Panel</Link>
      </nav>
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/user" element={<UserPanel />} />
      </Routes>
    </Router>
  );
}

export default App;

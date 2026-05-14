

import React from "react";

export default function Navbar({ onNavigate }) {
  return (
    <nav className="navbar">
      <h2>Grievance Analyzer</h2>
      <div className="nav-links">
        <button className="nav-btn" onClick={() => onNavigate("home")}>Home</button>
        <button className="nav-btn" onClick={() => onNavigate("submit")}>Submit Grievance</button>
        <button className="nav-btn" onClick={() => onNavigate("dashboard")}>Dashboard</button>
      </div>
    </nav>
  );
}

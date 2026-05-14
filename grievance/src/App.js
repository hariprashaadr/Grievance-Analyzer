import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import GrievanceForm from "./components/GrievanceForm";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Signup from "./components/Signup";

axios.defaults.baseURL = "http://127.0.0.1:5000";

export default function App() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(null);
  const [lastResult, setLastResult] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
      setView("home");
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    setView("login");
  }

  return (
    <div className="container">
      {user && <Navbar onNavigate={setView} />}
      {!user && view === "login" && (
        <Login
          onLogin={(email) => {
            setUser({ email });
            setView("home");
          }}
          goToSignup={() => setView("signup")}
        />
      )}
      {!user && view === "signup" && (
        <Signup goToLogin={() => setView("login")} />
      )}

      {user && view === "home" && <Landing onStart={() => setView("submit")} />}
      {user && view === "submit" && (
        <GrievanceForm
          onResult={(res) => {
            setLastResult(res);
            setView("dashboard");
          }}
        />
      )}
      {user && view === "dashboard" && <Dashboard lastResult={lastResult} />}

      {user && (
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button className="cta ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}

      <div className="footer">Grievance Analyzer © {new Date().getFullYear()}</div>
    </div>
  );
}

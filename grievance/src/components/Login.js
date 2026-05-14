import React, { useState } from "react";
import axios from "axios";

export default function Login({ onLogin, goToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("/api/login", { email, password });
      localStorage.setItem("user", JSON.stringify({ email }));
      onLogin(res.data.email);
    } catch (err) {
      setError(err?.response?.data?.error || "Login failed");
    }
  }

  return (
    <div className="card" style={{ maxWidth: 400, margin: "60px auto" }}>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <div className="result-card" style={{ color: "#b91c1c" }}>{error}</div>}
        <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
          <button className="cta primary" type="submit">Login</button>
          <button type="button" className="cta ghost" onClick={goToSignup}>Sign Up</button>
        </div>
      </form>
    </div>
  );
}

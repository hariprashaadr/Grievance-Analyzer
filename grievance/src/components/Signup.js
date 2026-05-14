import React, { useState } from "react";
import axios from "axios";

export default function Signup({ goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("/api/signup", { name, email, password });
      setSuccess(res.data.message);
    } catch (err) {
      setError(err?.response?.data?.error || "Signup failed");
    }
  }

  return (
    <div className="card" style={{ maxWidth: 400, margin: "60px auto" }}>
      <h3>Sign Up</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Full Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="label">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <div className="result-card" style={{ color: "#b91c1c" }}>{error}</div>}
        {success && <div className="result-card" style={{ color: "#15803d" }}>{success}</div>}
        <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
          <button className="cta primary" type="submit">Register</button>
          <button type="button" className="cta ghost" onClick={goToLogin}>Back to Login</button>
        </div>
      </form>
    </div>
  );
}

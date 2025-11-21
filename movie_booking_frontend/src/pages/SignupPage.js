// src/pages/SignupPage.js
import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/signup/", form);
      navigate("/login");
    } catch (err) {
      setError("Signup failed");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Signup</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input name="username" value={form.username} onChange={handleChange} />
        </div>
        <div style={{ marginTop: "0.5rem" }}>
          <label>Email: </label>
          <input name="email" value={form.email} onChange={handleChange} />
        </div>
        <div style={{ marginTop: "0.5rem" }}>
          <label>Password: </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <button style={{ marginTop: "1rem" }} type="submit">
          Signup
        </button>
      </form>
    </div>
  );
};

export default SignupPage;

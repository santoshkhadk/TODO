import { useState } from "react";
import API from "./api";
import "./style.css";

export default function Register({ setShowLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await API.post("register/", { username, password });
      alert("Registration successful. Please login.");
      setShowLogin(true);
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="container">
      <div className="card login-card">
        <h2>Create Account</h2>
        <p className="subtitle">Register to get started</p>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button className="primary" onClick={register}>
          Register
        </button>

        <p className="switch">
          Already have an account?
          <span onClick={() => setShowLogin(true)}> Login</span>
        </p>
      </div>
    </div>
  );
}
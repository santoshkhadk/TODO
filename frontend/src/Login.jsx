import { useState } from "react";
import API from "./api";
import "./style.css";

export default function Login({ setAuth ,setShowLogin}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
 

  const login = async () => {
    try {
      const res = await API.post("login/", { username, password });
      localStorage.setItem("token", res.data.access);
      setAuth(true);
    } catch {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="container">
      <div className="card login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to continue</p>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button className="primary" onClick={login}>
          Login
        </button>
        <p className="switch">
  Don’t have an account?
  <span onClick={() => setShowLogin(false)}> Register</span>
</p>
      </div>
    </div>
  );
}

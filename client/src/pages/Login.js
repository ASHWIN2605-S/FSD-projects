// Login page 
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login: doLogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login({ username, password });
    doLogin(res.data.user, res.data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: 400, margin: "auto"}}>
      <h2>Login</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
      <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>
  );
}

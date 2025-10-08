// Register page 
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { register } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { login: doLogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await register({ username, password, department, semester });
    doLogin(res.data.user, res.data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: 400, margin: "auto"}}>
      <h2>Register</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
      <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required />
      <input value={department} onChange={e => setDepartment(e.target.value)} placeholder="Department" required />
      <input value={semester} onChange={e => setSemester(e.target.value)} placeholder="Semester" required />
      <button type="submit">Register</button>
    </form>
  );
}

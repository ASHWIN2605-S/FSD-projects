// Navbar component 
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div className="navbar">
      <Link to="/">StudySpace</Link>
      <div>
        {user ? (
          <>
            <span>Hi, {user.username}</span>{" "}
            <button onClick={logout} style={{marginLeft: 10}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>{" "}
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

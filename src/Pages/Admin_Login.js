import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import "./Admin_Login.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/api/admin", { email, password });

      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/adminhome");
    } catch (err) {
      setError("❌ Invalid admin credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Admin Portal 🔐</h2>
        <p className="subtitle">Sign in to manage bookings and system settings</p>

        <input
          className="input-field"
          placeholder="Admin Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input-field"
          placeholder="Admin Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Sign In
        </button>

        {error && <p className="error-text">{error}</p>}

        <p className="register-text">
          Return to user login? <Link to="/">User Login</Link>
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;

import React, { useState } from "react";
import "./Login.css";
import { loginUser, registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const LoginPopup = ({ onClose }) => {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser({ email, password });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("authChanged"));

      alert("Login successful!");
      onClose();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await registerUser({ name, email, password });

      setSuccess("Registration successful! Please login.");

      setIsRegister(false);
      setName("");
      setPassword("");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProfile = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first to view your profile");
      return;
    }

    onClose();
    navigate("/profile");
  };

  const handleOrders = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first to view your orders");
      return;
    }

    onClose();
    navigate("/myorders");
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div
        className="login-popup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="login-header">
          <h2>{isRegister ? "Create Account" : "Sign in or create account"}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="login-divider">
          <span></span>
          <p>OR</p>
          <span></span>
        </div>

        {isRegister ? (
          <form onSubmit={handleRegister}>
            <div className="email-input">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="email-input">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="email-input">
              <input
                type="password"
                placeholder="Create Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <div className="email-input">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="email-input">
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

        {error && <p className="login-error">{error}</p>}
        {success && <p className="login-success">{success}</p>}

        <p className="register-switch">
          {isRegister ? "Already have an account?" : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setSuccess("");
              setPassword("");
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>

        <div className="login-bottom">
          <button onClick={handleOrders}>
            <span>♧</span> Orders
          </button>

          <button onClick={handleProfile}>
            <span>◎</span> Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;

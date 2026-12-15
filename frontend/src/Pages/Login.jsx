
import React, { useState } from "react";
import "./Login.css";

const LoginPopup = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [newsletter, setNewsletter] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    setShowPassword(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login functionality will be connected with backend.");
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div
        className="login-popup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="login-header">
          <h2>Sign in or create account</h2>

          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <button className="shop-login-btn">
          Sign in with Shop
        </button>

        <div className="login-divider">
          <span></span>
          <p>OR</p>
          <span></span>
        </div>

        {!showPassword ? (
          <form onSubmit={handleNext}>
            <div className="email-input">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">→</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <div className="email-input">
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">→</button>
            </div>
          </form>
        )}

        <label className="newsletter">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={(e) => setNewsletter(e.target.checked)}
          />
          Email me with news and offers
        </label>

        <div className="login-bottom">
          <button onClick={() => alert("Orders page")}>
            <span>♧</span> Orders
          </button>

          <button onClick={() => alert("Profile page")}>
            <span>◎</span> Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;

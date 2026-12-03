import React, { useState } from "react";
import "./Navbar.css";
import logoicon from "../../assets/logo.png";
import carticon from "../../assets/cart.png";
import profileicon from "../../assets/profile.png";

import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">

      <div className={`navbar-menu ${menuOpen ? "show-menu" : ""}`}>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/shop">Shop</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>
      </div>

      <button
        className="menubtn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Close ✕" : "Menu ☰"}
      </button>

      <div className="navbar-log">
        <Link to="/">
          <img src={logoicon} alt="logo" />
        </Link>
      </div>

      <div className="navbar-cart-profile">

        <div className="navbar-profile">
          <Link to="/profile">
            <img src={profileicon} alt="Profile" />
          </Link>
        </div>

        <div className="navbar-cart">
          <Link to="/cart">
            <img src={carticon} alt="Cart" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
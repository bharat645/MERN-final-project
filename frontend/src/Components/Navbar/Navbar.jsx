
import React, { useState } from "react";
import "./Navbar.css";

import logoicon from "../../assets/logo.png";

import { FaRegUser, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = ({ onLoginClick, onCartClick, cartCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="navbar">

      <div className={`navbar-menu ${menuOpen ? "show-menu" : ""}`}>
        <ul>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link></li>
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

          <button
            type="button"
            className="navbar-profile-btn"
            onClick={onLoginClick}
            aria-label="User profile"
          >
            <FaRegUser />
          </button>


          <button
            type="button"
            className="navbar-cart-btn"
            onClick={onCartClick}
            aria-label="Open cart"
          >
            <FaShoppingBag />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>

        </div>

      </div>

    </div>
  );
};

export default Navbar;

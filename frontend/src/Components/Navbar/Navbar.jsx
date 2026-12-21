
import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logoicon from "../../assets/logo.png";

import {
  FaRegUser,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaBox
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import ProductSection from "../ProductCart/ProductSetion";

const Navbar = ({
  onLoginClick,
  onCartClick,
  cartCount = 0
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("user")) || null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("userUpdated", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("userUpdated", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleAccountClick = () => {
    const token = localStorage.getItem("token");

    if (token) {
      setAccountOpen(!accountOpen);
    } else {
      onLoginClick();
    }

    closeMenu();
  };

  const handleNavigation = (path) => {
    setAccountOpen(false);
    navigate(path);
  };

  const firstLetter = user?.name?.trim()?.charAt(0)?.toUpperCase();

  return (
    <nav className="navbar">

      {/* Mobile Menu Button */}
      <button
        className="menubtn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Website Logo */}
      <div className="navbar-log">
        <Link to="/" onClick={closeMenu}>
          <img src={logoicon} alt="logo" />
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className={`navbar-menu ${menuOpen ? "show-menu" : ""}`}>

        <div className="mobile-menu-close">
          <button onClick={closeMenu} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        <ul>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About</Link></li>
          <li><Link to="/shop" onClick={closeMenu}>Shop</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact Us</Link></li>
        </ul>

        {/* Featured Collection - Mobile Only */}
        <div className="mobile-featured">
          <h3>Featured Collection</h3>
          <ProductSection layout="row" />
        </div>

      </div>

      {/* Profile and Cart */}
      <div className="navbar-cart-profile">

        {/* Account Button */}
        <button
          type="button"
          className={`navbar-profile-btn ${user ? "logged-in" : ""}`}
          onClick={handleAccountClick}
          aria-label="User account"
        >
          {localStorage.getItem("token") && firstLetter
            ? firstLetter
            : <FaRegUser />}
        </button>

        {/* Account Popup */}
        {accountOpen && (
          <div className="account-popup">

            <div className="account-popup-header">
              <h3>Account</h3>

              <button
                className="account-close"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account"
              >
                <FaTimes />
              </button>
            </div>

            <p className="account-email">
              {user?.email || ""}
            </p>

            <div className="account-actions">

              <button
                className="account-action-btn"
                onClick={() => handleNavigation("/myorders")}
              >
                <FaBox />
                <span>Orders</span>
              </button>

              <button
                className="account-action-btn"
                onClick={() => handleNavigation("/profile")}
              >
                <FaRegUser />
                <span>Profile</span>
              </button>

            </div>

          </div>
        )}

        {/* Cart Button */}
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

    </nav>
  );
};

export default Navbar;

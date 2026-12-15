
import "./App.css";
import React, { useState } from "react";

import AnnouncementBar from "./Components/AnnouncementBar/AnnouncementBar";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Cart from "./Components/Cart/cart";
import LoginPopup from "./Pages/Login";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Home from "./Pages/home";
import About from "./Pages/About";
import Contact from "./Pages/ContactAs";
import Shop from "./Pages/Shop";
import AllProduct from "./Components/AllProduct/AllProduct";
import ProductDetail from "./Pages/ProductDetail";
import Checkout from "./Pages/checkout";

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showLogin, setShowLogin] = useState(false);

  const location = useLocation();
  const isCheckout = location.pathname === "/checkout";

  // Add Product To Cart
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingProduct = prevItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setIsCartOpen(true);
  };

  // Total Cart Quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      {!isCheckout && (
        <>
          <AnnouncementBar />

          <Navbar
            onCartClick={() => setIsCartOpen(true)}
            cartCount={cartCount}
            onLoginClick={() => setShowLogin(true)}
          />
        </>
      )}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/allproducts" element={<AllProduct />} />

        <Route path="/bags" element={<AllProduct />} />

        <Route path="/hoodies" element={<AllProduct />} />

        <Route path="/tees" element={<AllProduct />} />

        <Route
          path="/products/:id"
          element={
            <ProductDetail onAddToCart={handleAddToCart} />
          }
        />

        {/* Checkout Page */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
      </Routes>

      <Footer />

      {/* Cart Drawer */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      {/* Login Popup */}
      {showLogin && (
        <LoginPopup
          onClose={() => setShowLogin(false)}
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

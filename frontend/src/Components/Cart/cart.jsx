
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = ({
  isOpen,
  onClose,
  cartItems = [],
  setCartItems
}) => {
  const navigate = useNavigate();

  const updateQuantity = (id, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <h3>
            Your Bag (
            {cartItems.reduce(
              (total, item) => total + item.quantity,
              0
            )} Items)
          </h3>

          <button className="cart-close" onClick={onClose}>
            CLOSE ✕
          </button>
        </div>

        <div className="cart-scroll-content">
          <section className="cart-section">

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <h1>Did you forget something?</h1>
                <p>Your bag is empty. Let’s fix that.</p>
              </div>
            ) : (
              <>
                <div className="cart-products">
                  {cartItems.map((item) => (
                    <div className="cart-product" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-product-info">
                        <h3>{item.name}</h3>
                        <p>${item.price}</p>

                        <div className="quantity-control">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-btn"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>

                      <p className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="cart-total">
                    <h3>Subtotal</h3>
                    <h3>${totalPrice.toFixed(2)}</h3>
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    CHECKOUT
                  </button>
                </div>
              </>
            )}

          </section>
        </div>
      </div>
    </div>
  );
};

export default Cart;

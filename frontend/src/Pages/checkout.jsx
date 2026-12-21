
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/api";
import "./Checkout.css";

const Checkout = ({ cartItems = [], setCartItems }) => {
  const navigate = useNavigate();

  const [sameAddress, setSameAddress] = useState(true);
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    billingName: "",
    billingPhone: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingPincode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: ""
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping - discount;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "RAFTAA10") {
      setDiscount(Math.round(subtotal * 0.10));
      alert("Coupon applied successfully!");
    } else {
      setDiscount(0);
      alert("Invalid coupon code!");
    }
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!cartItems.length) {
      alert("Your cart is empty!");
      return;
    }

    if (!localStorage.getItem("token")) {
      alert("Please login before placing an order.");
      navigate("/");
      return;
    }

    if (payment === "upi" && !form.upiId.trim()) {
      alert("Please enter your UPI ID");
      return;
    }

    if (
      (payment === "card" || payment === "debit") &&
      (!form.cardNumber || !form.expiry || !form.cvv)
    ) {
      alert("Please fill card details");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item._id || item.id,
          name: item.name,
          image: item.image,
          price: Number(item.price),
          quantity: Number(item.quantity)
        })),

        shippingAddress: {
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode
        },

        paymentMethod: payment,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        discount: discount,
        totalPrice: total
      };

      await createOrder(orderData);

      alert("Your order has been placed successfully!");

      setCartItems([]);
      navigate("/myorders");

    } catch (error) {
      alert(error.message || "Something went wrong while placing your order.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-brand" onClick={() => navigate("/")}>
        RAFTAAR
      </div>

      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order and get it delivered</p>
      </div>

      <div className="checkout-progress">
        <div className="progress-step active">
          <span>✓</span>
          <p>Cart</p>
        </div>

        <div className="progress-line"></div>

        <div className="progress-step active">
          <span>2</span>
          <p>Address</p>
        </div>

        <div className="progress-line"></div>

        <div className="progress-step">
          <span>3</span>
          <p>Payment</p>
        </div>

        <div className="progress-line"></div>

        <div className="progress-step">
          <span>4</span>
          <p>Confirmation</p>
        </div>
      </div>

      <form onSubmit={handleOrder} className="checkout-layout">

        <div className="checkout-left">

          <section className="checkout-card">
            <h2>Your Order Items</h2>

            {cartItems.map((item) => (
              <div className="checkout-product" key={item._id || item.id}>
                <img src={item.image} alt={item.name} />

                <div className="checkout-product-info">
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <span>${item.price} each</span>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}
          </section>

          <section className="checkout-card">
            <h2>Delivery Address</h2>

            <div className="checkout-fields">

              <div className="checkout-field">
                <label>Full Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>Mobile Number *</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>Email Address *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>Address *</label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House / Street Address"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>City *</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>State *</label>
                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>PIN Code *</label>
                <input
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="Enter PIN code"
                  maxLength="6"
                  required
                />
              </div>

            </div>
          </section>

          <section className="checkout-card">
            <h2>Billing Address</h2>

            <label className="billing-check">
              <input
                type="checkbox"
                checked={sameAddress}
                onChange={(e) => setSameAddress(e.target.checked)}
              />
              Same as delivery address
            </label>

            {!sameAddress && (
              <div className="checkout-fields billing-fields">

                <div className="checkout-field">
                  <label>Billing Name *</label>
                  <input
                    name="billingName"
                    value={form.billingName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Mobile Number *</label>
                  <input
                    name="billingPhone"
                    value={form.billingPhone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field full-field">
                  <label>Billing Address *</label>
                  <input
                    name="billingAddress"
                    value={form.billingAddress}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>City *</label>
                  <input
                    name="billingCity"
                    value={form.billingCity}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>State *</label>
                  <input
                    name="billingState"
                    value={form.billingState}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>PIN Code *</label>
                  <input
                    name="billingPincode"
                    value={form.billingPincode}
                    onChange={handleChange}
                    maxLength="6"
                    required
                  />
                </div>

              </div>
            )}
          </section>

          <section className="checkout-card">
            <h2>💳 Payment Method</h2>

            <div className="payment-options">

              {[
                { id: "cod", label: "Cash on Delivery", icon: "💵" },
                { id: "upi", label: "UPI Payment", icon: "📱" },
                { id: "card", label: "Credit Card", icon: "💳" },
                { id: "debit", label: "Debit Card", icon: "💳" }
              ].map((method) => (
                <label
                  key={method.id}
                  className={`payment-option ${
                    payment === method.id ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={payment === method.id}
                    onChange={(e) => setPayment(e.target.value)}
                  />

                  <span>{method.icon}</span>
                  <strong>{method.label}</strong>
                </label>
              ))}

            </div>

            {(payment === "card" || payment === "debit") && (
              <div className="checkout-fields card-fields">

                <div className="checkout-field full-field">
                  <label>Card Number *</label>
                  <input
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="XXXX XXXX XXXX XXXX"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>Expiry Date *</label>
                  <input
                    name="expiry"
                    value={form.expiry}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label>CVV *</label>
                  <input
                    name="cvv"
                    type="password"
                    maxLength="4"
                    value={form.cvv}
                    onChange={handleChange}
                    placeholder="CVV"
                    required
                  />
                </div>

              </div>
            )}

            {payment === "upi" && (
              <div className="checkout-field upi-field">
                <label>UPI ID *</label>
                <input
                  name="upiId"
                  value={form.upiId}
                  onChange={handleChange}
                  placeholder="example@upi"
                  required
                />
              </div>
            )}

          </section>

          <div className="checkout-security">
            <span>🛡️</span>

            <div>
              <h3>Secure & Safe Checkout</h3>
              <p>Your information is protected with us.</p>
            </div>

            <div className="security-features">
              <span>🔒 100% Secure</span>
              <span>🚚 Fast Delivery</span>
              <span>☎ 24/7 Support</span>
            </div>
          </div>

        </div>

        <aside className="checkout-right">

          <section className="checkout-card order-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div className="summary-product" key={item._id || item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="coupon-box">
              <h3>Have a Coupon Code?</h3>

              <div className="coupon-input">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon code"
                />

                <button type="button" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              <small>Try RAFTAA10 for 10% off</small>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping Charges</span>
              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="summary-row discount-row">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>

            <div className="summary-total">
              <h2>Grand Total</h2>
              <h2>${total.toFixed(2)}</h2>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading}
            >
              {loading ? "PLACING ORDER..." : "PLACE ORDER →"}
            </button>

            <p className="terms-text">
              By placing your order, you agree to our{" "}
              <u>Terms & Conditions</u> and <u>Privacy Policy</u>.
            </p>

          </section>

        </aside>

      </form>
    </div>
  );
};

export default Checkout;

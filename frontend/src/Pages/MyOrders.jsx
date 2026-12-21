
import React, { useEffect, useState } from "react";
import { getMyOrders } from "../services/api";
import "./MyOrders.css";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="my-orders">Loading orders...</div>;
  }

  if (error) {
    return <div className="my-orders">{error}</div>;
  }

  return (
    <div className="my-orders">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-header">
              <h3>Order #{order._id.slice(-8)}</h3>
              <span>{order.orderStatus}</span>
            </div>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>

            <p>
              <strong>Payment:</strong> {order.paymentMethod}
            </p>

            <p>
              <strong>Payment Status:</strong> {order.paymentStatus}
            </p>

            <div className="order-products">
              {order.orderItems.map((item, index) => (
                <div className="order-product" key={item._id || index}>
                  {item.image && (
                    <img src={item.image} alt={item.name} />
                  )}
                  <div>
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ${item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3>Total: ${order.totalPrice}</h3>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;

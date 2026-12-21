
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPanel.css";

const API_URL = "http://localhost:5000/api";

const emptyImages = ["", "", "", ""];

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  images: [...emptyImages],
  colors: "",
  sizes: "",
  stock: "",
  status: "active"
};

const AdminPanel = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
      }

      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch All Orders
  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/orders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch orders");
      }

      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch All Users
  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/users`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch users");
      }

      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // Load Dashboard Data
  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchUsers();
  }, []);

  // Product Form Change
  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  };

  // Image URL Change
  const handleImageUrlChange = (index, value) => {
    setForm((previous) => {
      const images = [...previous.images];
      images[index] = value;

      return { ...previous, images };
    });
  };

  // Upload Image to Cloudinary
  const handleImageUpload = async (e, index) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploadingIndex(index);
      setError("");

      const imageData = new FormData();
      imageData.append("image", file);

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {},
        body: imageData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed");
      }

      const imageUrl =
        data.image?.url ||
        data.imageUrl ||
        data.url ||
        "";

      if (!imageUrl) {
        throw new Error("Image URL was not returned by backend.");
      }

      handleImageUrlChange(index, imageUrl);

    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingIndex(null);
      e.target.value = "";
    }
  };

  // Remove Image
  const removeImage = (index) => {
    handleImageUrlChange(index, "");
  };

  // Add or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login as admin");
      navigate("/");
      return;
    }

    const selectedImages = form.images.filter((image) =>
      image.trim()
    );

    const productData = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,

      image: selectedImages[0] || "",
      images: selectedImages,

      colors: form.colors
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      sizes: form.sizes
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      stock: Number(form.stock || 0),
      status: form.status
    };

    try {
      setLoading(true);
      setError("");

      const url = editingId
        ? `${API_URL}/products/${editingId}`
        : `${API_URL}/products`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product operation failed");
      }

      alert(
        data.message ||
        (editingId ? "Product updated" : "Product added")
      );

      setForm({
        ...initialForm,
        images: [...emptyImages]
      });

      setEditingId(null);

      await fetchProducts();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit Product
  const handleEdit = (product) => {
    const existingImages =
      product.images?.length > 0
        ? product.images
        : product.image
          ? [product.image]
          : [];

    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "",

      images: [
        existingImages[0] || "",
        existingImages[1] || "",
        existingImages[2] || "",
        existingImages[3] || ""
      ],

      colors: (product.colors || []).join(", "),
      sizes: (product.sizes || []).join(", "),
      stock: product.stock ?? 0,
      status: product.status || "active"
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete Product
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this product?"
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product deletion failed");
      }

      alert(data.message || "Product deleted");

      await fetchProducts();

    } catch (err) {
      setError(err.message);
    }
  };

  // Update Order Status
  const handleOrderStatus = async (orderId, orderStatus) => {
    if (!token) {
      alert("Please login as admin");
      return;
    }

    try {
      setUpdatingOrderId(orderId);
      setError("");

      const response = await fetch(
        `${API_URL}/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ orderStatus })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      alert("Order status updated successfully");

      await fetchOrders();

    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setForm({
      ...initialForm,
      images: [...emptyImages]
    });

    setEditingId(null);
    setError("");
  };

  return (
    <div className="admin-page">

      {/* Admin Header */}
      <div className="admin-header">
        <div>
          <h1>RAFTAAR Admin Panel</h1>
          <p>Manage your store products, orders and customers</p>
        </div>

        <button onClick={() => navigate("/")}>
          Visit Website
        </button>
      </div>

      {/* Dashboard Stats */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <h3>Total Products</h3>
          <h2>{products.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Active Products</h3>
          <h2>
            {products.filter(
              (item) => item.status === "active"
            ).length}
          </h2>
        </div>

        <div className="admin-stat-card">
          <h3>Inactive Products</h3>
          <h2>
            {products.filter(
              (item) => item.status === "inactive"
            ).length}
          </h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Users</h3>
          <h2>{users.length}</h2>
        </div>

      </div>

      {/* Add Product Form */}
      <section className="admin-section">

        <h2>
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>

        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >

          <div className="admin-form-grid">

            <div className="admin-field">
              <label>Product Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product name"
                required
              />
            </div>

            <div className="admin-field">
              <label>Price</label>
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
              />
            </div>

            <div className="admin-field">
              <label>Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Bag, Hoodie, T-Shirt"
                required
              />
            </div>

            <div className="admin-field">
              <label>Stock</label>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={handleChange}
                placeholder="Available stock"
              />
            </div>

            {/* Product Images */}
            <div className="admin-field full-width">

              <label>
                Product Images (Maximum 4 - Optional)
              </label>

              <div className="admin-image-grid">

                {form.images.map((image, index) => (

                  <div
                    className="admin-image-slot"
                    key={index}
                  >

                    <h4>Image {index + 1}</h4>

                    <input
                      type="url"
                      value={image}
                      onChange={(e) =>
                        handleImageUrlChange(index, e.target.value)
                      }
                      placeholder="Paste image URL"
                    />

                    <label className="admin-upload-label">

                      {uploadingIndex === index
                        ? "Uploading..."
                        : "Choose image from computer"}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, index)
                        }
                        disabled={uploadingIndex !== null}
                      />

                    </label>

                    {image && (
                      <div className="admin-image-preview">

                        <img
                          src={image}
                          alt={`Product preview ${index + 1}`}
                        />

                        <button
                          type="button"
                          className="admin-remove-image"
                          onClick={() => removeImage(index)}
                        >
                          Remove
                        </button>

                      </div>
                    )}

                  </div>

                ))}

              </div>
            </div>

            <div className="admin-field full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Product description"
                rows="4"
                required
              />
            </div>

            <div className="admin-field">
              <label>Colors</label>
              <input
                name="colors"
                value={form.colors}
                onChange={handleChange}
                placeholder="Black, White, Blue"
              />
            </div>

            <div className="admin-field">
              <label>Sizes</label>
              <input
                name="sizes"
                value={form.sizes}
                onChange={handleChange}
                placeholder="S, M, L, XL"
              />
            </div>

            <div className="admin-field">
              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

          </div>

          {error && (
            <p className="admin-error">{error}</p>
          )}

          <div className="admin-form-actions">

            <button
              type="submit"
              disabled={loading || uploadingIndex !== null}
            >
              {loading
                ? "Please wait..."
                : editingId
                  ? "Update Product"
                  : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </section>

      {/* Products List */}
      <section className="admin-section">

        <h2>Products List ({products.length})</h2>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (

          <div className="admin-table-wrapper">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {products.map((product) => (

                  <tr key={product._id}>

                    <td>
                      <img
                        src={
                          product.images?.[0] ||
                          product.image
                        }
                        alt={product.name}
                        className="admin-product-image"
                      />
                    </td>

                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>{product.stock}</td>
                    <td>{product.status}</td>

                    <td>
                      <div className="admin-actions">

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* Orders Management */}
      <section className="admin-section">

        <h2>Orders Management ({orders.length})</h2>

        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (

          <div className="admin-table-wrapper">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Details</th>
                  <th>Product</th>
                  <th>Address</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Order Status</th>
                </tr>
              </thead>

              <tbody>

                {orders.map((order) => (

                  <tr key={order._id}>

                    <td>{order._id}</td>

                    <td>
                      <strong>
                        {order.shippingAddress?.name || order.user?.name}
                      </strong>
                      <br />
                      {order.shippingAddress?.email || order.user?.email}
                      <br />
                      {order.shippingAddress?.phone}
                    </td>

                    <td>
                      {order.orderItems?.map((item, index) => (
                        <div key={item._id || index}>
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </td>

                    <td>
                      {order.shippingAddress?.address},
                      {" "}{order.shippingAddress?.city},
                      {" "}{order.shippingAddress?.state}
                      <br />
                      PIN: {order.shippingAddress?.pincode}
                    </td>

                    <td>
                      {order.paymentMethod?.toUpperCase()}
                      <br />
                      {order.paymentStatus}
                    </td>

                    <td>₹{order.totalPrice}</td>

                    <td>
                      <select
                        value={order.orderStatus}
                        disabled={updatingOrderId === order._id}
                        onChange={(e) =>
                          handleOrderStatus(order._id, e.target.value)
                        }
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      {updatingOrderId === order._id && (
                        <small>Updating...</small>
                      )}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* Users Management */}
      <section className="admin-section">

        <h2>Users Management ({users.length})</h2>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (

          <div className="admin-table-wrapper">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Registered Date</th>
                </tr>
              </thead>

              <tbody>

                {users.map((user, index) => (

                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>

                    <td>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-IN")
                        : "N/A"}
                    </td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {error && (
        <p className="admin-error">{error}</p>
      )}

    </div>
  );
};

export default AdminPanel;

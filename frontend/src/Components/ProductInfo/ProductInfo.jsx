
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearchPlus, FaTimes } from "react-icons/fa";
import { getProductById } from "../../services/api";
import "./ProductInfo.css";

const ProductPage = () => {
  const id = "6b23d508f175fd825479c10b";
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        setProduct(data.product || data);
        setCurrentIndex(0);
        setQuantity(1);
      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError("Unable to load product. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  const stock = Number(product?.stock ?? 0);
  const isOutOfStock = stock <= 0;

  const productImages = product
    ? product.images?.length
      ? product.images
      : product.image
        ? [product.image]
        : []
    : [];

  const handlePrevImage = (e) => {
    e?.stopPropagation();

    if (!productImages.length) return;

    setCurrentIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e) => {
    e?.stopPropagation();

    if (!productImages.length) return;

    setCurrentIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    if (quantity < stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleBuyNow = () => {
    if (!product || isOutOfStock) return;

    navigate(`/products/${product._id}`);
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <p>Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-wrapper">
        <p>{error || "Product not found."}</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <aside className="vertical-ticker">
        <div className="ticker-text">
          NEW IN STOCK. NEW IN STOCK. NEW IN STOCK. NEW IN STOCK.
        </div>
      </aside>

      <div className="main-content-area">
        <header className="collection-header">
          <h2>The RAFTAAR Collection</h2>
        </header>

        <main className="product-container">
          <section className="product-info-col">
            <div className="product-content">
              <h1 className="product-title">{product.name}</h1>

              <div className="details-accordion">
                <button
                  type="button"
                  className="details-toggle"
                  onClick={() => setDetailsOpen(!detailsOpen)}
                  aria-expanded={detailsOpen}
                >
                  <span>The Details</span>
                  <span className={`chevron ${detailsOpen ? "open" : ""}`}>
                    ⌄
                  </span>
                </button>

                {detailsOpen && (
                  <div className="details-body">
                    <p>{product.description}</p>

                    <h3>Features</h3>
                    <ul>
                      {product.features?.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="stock-status">
                <span className="status-dot"></span>
                <span>
                  {isOutOfStock
                    ? "Out of Stock"
                    : `Only ${stock} left!`}
                </span>
              </div>

              <div className="action-grid">
                <div className="qty-box">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1 || isOutOfStock}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    onClick={handleIncrement}
                    disabled={isOutOfStock || quantity >= stock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="price-box">
                  ${Number(product.price).toFixed(2)}
                </div>

                {isOutOfStock ? (
                  <span className="sold-out-btn">
                    SOLD OUT
                  </span>
                ) : (
                  <span className="in-stock-btn">
                    IN STOCK
                  </span>
                )}
              </div>

              <button
                className="shop-pay-btn"
                onClick={handleBuyNow}
                disabled={isOutOfStock}
              >
                BUY NOW
              </button>

              <div className="more-payment">
                <a href="#payment-options">
                  More payment options
                </a>
              </div>
            </div>

            {showBadge && (
              <div className="discount-badge">
                <span>10% off</span>
                <button
                  className="close-badge"
                  onClick={() => setShowBadge(false)}
                  aria-label="Close offer"
                >
                  ✕
                </button>
              </div>
            )}
          </section>

          <section className="product-gallery-col">
            {productImages.length > 0 ? (
              <>
                <button
                  className="zoom-btn"
                  aria-label="Zoom image"
                  onClick={() => setIsZoomOpen(true)}
                >
                  <FaSearchPlus />
                </button>

                <button
                  className="nav-arrow left-arrow"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                >
                  ‹
                </button>

                <div
                  className="image-wrapper"
                  onClick={() => setIsZoomOpen(true)}
                >
                  <img
                    key={`${id}-${currentIndex}`}
                    src={productImages[currentIndex]}
                    alt={product.name}
                    className="product-image fade-in"
                    style={{ cursor: "zoom-in" }}
                  />
                </div>

                <button
                  className="nav-arrow right-arrow"
                  onClick={handleNextImage}
                  aria-label="Next image"
                >
                  ›
                </button>

                <div className="gallery-dots">
                  {productImages.map((_, index) => (
                    <span
                      key={index}
                      className={`dot ${
                        index === currentIndex ? "active" : ""
                      }`}
                      onClick={() => setCurrentIndex(index)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <p>No product images available.</p>
            )}
          </section>
        </main>
      </div>

      {isZoomOpen && productImages.length > 0 && (
        <div
          className="zoom-modal-overlay"
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            className="zoom-close-btn"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close zoom"
          >
            <FaTimes />
          </button>

          <button
            className="zoom-nav-arrow left"
            onClick={handlePrevImage}
            aria-label="Previous zoomed image"
          >
            ‹
          </button>

          <div
            className="zoom-image-container"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={productImages[currentIndex]}
              alt={product.name}
              className="zoomed-img"
            />
          </div>

          <button
            className="zoom-nav-arrow right"
            onClick={handleNextImage}
            aria-label="Next zoomed image"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductPage;

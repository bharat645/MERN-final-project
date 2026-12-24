import React, { useState } from 'react';
import './ProductInfo.css';
import sizeguide from "../../assets/size-guide.png";
import fronthoodies from "../../assets/fronthoddies.png";
import backhoodies from "../../assets/backhoddies.png";
import { FaSearchPlus, FaTimes } from "react-icons/fa";
const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const productImages = [
    {
      src: fronthoodies,
      alt: 'MAJAJAN Maroon Hoodie Front View',
    },
    {
      src: backhoodies,
      alt: 'MAJAJAN Maroon Hoodie Back View',
    },
    {
      src: sizeguide,
      alt: 'MAJAJAN Hoodie Size Guide',
    },
  ];

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? productImages.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const toggleDetails = () => {
    setDetailsOpen(!detailsOpen);
  };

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
              <h1 className="product-title">MAJAJAN Hoodie</h1>

              <div className="details-accordion">
                <button
                  type="button"
                  className="details-toggle"
                  onClick={toggleDetails}
                  aria-expanded={detailsOpen}
                >
                  <span>The Details</span>
                  <span className={`chevron ${detailsOpen ? 'open' : ''}`}>
                    ⌄
                  </span>
                </button>

                {detailsOpen && (
                  <div className="details-body">
                    <p>
                      A tribute to the modern Punjabi woman — confident, rooted,
                      and unapologetically herself.
                    </p>
                    <p>
                      The MAJAJAN Hoodie blends heritage with contemporary
                      streetwear, featuring an exclusive oversized back graphic
                      inspired by Punjabi culture and everyday confidence.
                      Crafted from premium heavyweight cotton fleece, it
                      delivers exceptional comfort, warmth, and durability while
                      maintaining a clean oversized silhouette.
                    </p>
                    <h3>Features</h3>
                    <ul>
                      <li>420 GSM premium heavyweight cotton fleece</li>
                      <li>Oversized fit with drop shoulders</li>
                      <li>Soft brushed interior for all-day comfort</li>
                      <li>High-quality screen-printed MAJAJAN artwork</li>
                      <li>Premium embroidery on the front</li>
                      <li>Double-layer hood construction</li>
                      <li>Ribbed cuffs and hem for a structured fit</li>
                      <li>Designed in Australia by Raftaar</li>
                    </ul>
                    <p>Rooted in Heritage. Built for the Next Generation.</p>
                  </div>
                )}
              </div>

              <div className="stock-status">
                <span className="status-dot"></span>
                <span>Only left!</span>
              </div>

              <div className="action-grid">
                <div className="qty-box">
                  <button onClick={handleDecrement} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{quantity}</span>
                  <button onClick={handleIncrement} aria-label="Increase quantity">
                    +
                  </button>
                </div>

                <div className="price-box">$89.00</div>

                <button className="sold-out-btn" disabled>
                  SOLD OUT
                </button>
              </div>

              <button className="shop-pay-btn">
                Buy with <span className="shop-logo">shop</span>
              </button>

              <div className="more-payment">
                <a href="#payment-options">More payment options</a>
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

            <div className="image-wrapper" onClick={() => setIsZoomOpen(true)}>
              <img
                key={currentIndex}
                src={productImages[currentIndex].src}
                alt={productImages[currentIndex].alt}
                className="product-image fade-in"
                style={{ cursor: 'zoom-in' }}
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
                  className={`dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
          </section>
        </main>
      </div>

      {isZoomOpen && (
        <div className="zoom-modal-overlay" onClick={() => setIsZoomOpen(false)}>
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
              src={productImages[currentIndex].src}
              alt={productImages[currentIndex].alt}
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

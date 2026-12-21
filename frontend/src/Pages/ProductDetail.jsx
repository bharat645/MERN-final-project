
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";

import "./ProductDetail.css";
import Collections from "../Components/colllections/collection";
import bottom from "../../public/images/detailpage.png";

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("details");
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Fetch single product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Product options
  const sizes =
    product?.sizes?.length
      ? product.sizes
      : ["XS", "S", "M", "L", "XL"];

  const colors =
    product?.colors?.length
      ? product.colors
      : ["Black"];

  // Product images - support images array and old single image
  const productImages = product
    ? [
        ...(Array.isArray(product.images) ? product.images : []),
        ...(product.image ? [product.image] : []),
      ]
        .filter(
          (img) =>
            typeof img === "string" && img.trim() !== ""
        )
        .filter(
          (img, index, arr) => arr.indexOf(img) === index
        )
    : [];

  // Reset product selections
  useEffect(() => {
    if (product) {
      setSelectedImgIndex(0);
      setSelectedSize(
        product.sizes?.length ? product.sizes[0] : "XS"
      );
      setSelectedColor(
        product.colors?.length ? product.colors[0] : "Black"
      );
      setQuantity(1);
      setOpenAccordion("details");
      setActiveHotspot(null);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [product]);

  // Loading state
  if (loading) {
    return (
      <div className="pd-not-found">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="pd-not-found">
        <h2>Product Not Found</h2>
        <p>This product is not available.</p>
      </div>
    );
  }

  // Product information
  const isBag =
    product.category?.toLowerCase() === "bag";

  const stock = Number(product.stock) || 0;

  const isSoldOut =
    stock <= 0 ||
    product.status?.toLowerCase() !== "active";

  const description =
    typeof product.description === "string"
      ? product.description
      : Array.isArray(product.description)
        ? product.description.join(" ")
        : "Premium quality product by RAFTAAR.";

  const features = Array.isArray(product.features)
    ? product.features
    : [
        "Premium Quality",
        "Comfortable Fit",
        "Durable Material",
      ];

  // Color mapping
  const colorMap = {
    Black: "#111111",
    White: "#ffffff",
    Brown: "#795548",
    Grey: "#808080",
    Cream: "#f5e6cc",
    Olive: "#708238",
    Navy: "#000080",
    "Dark Brown": "#3b1b19",
  };

  // Product hotspots
  const hotspots = [
    {
      id: 1,
      top: "22%",
      left: "42%",
      text: "Premium Quality Fabric",
    },
    {
      id: 2,
      top: "68%",
      left: "38%",
      text: "High-Quality Print",
    },
    {
      id: 3,
      top: "36%",
      left: "58%",
      text: "Signature RAFTAAR Design",
    },
  ];

  // Previous image
  const handlePrevImg = () => {
    if (productImages.length <= 1) return;

    setSelectedImgIndex((prev) =>
      prev === 0
        ? productImages.length - 1
        : prev - 1
    );
  };

  // Next image
  const handleNextImg = () => {
    if (productImages.length <= 1) return;

    setSelectedImgIndex((prev) =>
      prev === productImages.length - 1
        ? 0
        : prev + 1
    );
  };

  // Accordion toggle
  const toggleAccordion = (section) => {
    setOpenAccordion((prev) =>
      prev === section ? "" : section
    );
  };

  // Cart product
  const getCartProduct = () => ({
    ...product,
    id: product._id || product.id,
    image: productImages[0] || product.image || "",
    images: productImages,
    selectedSize: isBag ? null : selectedSize,
    selectedColor,
    quantity,
  });

  // Add to cart
  const handleAddToCart = () => {
    if (isSoldOut || !onAddToCart) return;

    onAddToCart(getCartProduct());
  };

  // Buy Now
  const handleBuyNow = () => {
    if (isSoldOut || !onAddToCart) return;

    onAddToCart(getCartProduct());
    navigate("/checkout");
  };

  return (
    <div className="product-detail-page">

      {/* MAIN PRODUCT SECTION */}
      <section className="pd-main-container">

        <div className="pd-gallery">

          {/* Product Thumbnails */}
          <div className="pd-thumbnails">
            {productImages.map((img, index) => (
              <button
                type="button"
                key={`${img}-${index}`}
                className={`pd-thumb-item ${
                  selectedImgIndex === index ? "active" : ""
                }`}
                onClick={() => setSelectedImgIndex(index)}
                aria-label={`View product image ${index + 1}`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                />
              </button>
            ))}
          </div>

          {/* Main Product Image */}
          <div className="pd-main-image-box">
            {productImages.length > 0 ? (
              <img
                key={productImages[selectedImgIndex]}
                src={productImages[selectedImgIndex]}
                alt={product.name}
              />
            ) : (
              <p>Product image not available</p>
            )}

            {productImages.length > 1 && (
              <>
                <button
                  type="button"
                  className="pd-slider-arrow left"
                  onClick={handlePrevImg}
                  aria-label="Previous image"
                >
                  &#8249;
                </button>

                <button
                  type="button"
                  className="pd-slider-arrow right"
                  onClick={handleNextImg}
                  aria-label="Next image"
                >
                  &#8250;
                </button>
              </>
            )}
          </div>

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="pd-info">

          <h1 className="pd-title">
            {product.name}
          </h1>

          <div className="pd-price">
            ${Number(product.price).toFixed(2)}

            {product.oldPrice && (
              <span className="pd-old-price">
                ${Number(product.oldPrice).toFixed(2)}
              </span>
            )}
          </div>

          <p className="pd-installment">
            Pay in 4 interest-free installments for orders over $50.00
          </p>

          <div className="pd-highlights-link">
            Key Product Highlights
          </div>

          {/* SIZE SELECTOR */}
          {!isBag && (
            <div className="pd-option-group">

              <div className="pd-option-header">
                <span>
                  Size: <strong>{selectedSize}</strong>
                </span>

                <span className="pd-sku">
                  SKU: {product.sku || `RAF-${product._id}`}
                </span>
              </div>

              <div className="pd-size-grid">
                {sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    className={`pd-size-btn ${
                      selectedSize === size ? "active" : ""
                    }`}
                    disabled={isSoldOut}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

            </div>
          )}

          {/* COLOR SELECTOR */}
          <div className="pd-option-group">

            <div className="pd-option-header">
              <span>
                Color: <strong>{selectedColor}</strong>
              </span>
            </div>

            <div className="pd-color-thumbs">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`pd-color-box ${
                    selectedColor === color ? "active" : ""
                  }`}
                  disabled={isSoldOut}
                  onClick={() => setSelectedColor(color)}
                  title={color}
                  style={{
                    backgroundColor: colorMap[color] || color,
                  }}
                  aria-label={color}
                />
              ))}
            </div>

          </div>

          {/* STOCK STATUS */}
          <div className="pd-stock-status">

            <span
              className={`stock-dot ${
                isSoldOut ? "low" : "in"
              }`}
            />

            {isSoldOut
              ? "Sold Out"
              : `${stock} In Stock`}

          </div>

          {/* QUANTITY AND ADD TO CART */}
          <div className="pd-action-row">

            <div className="pd-qty-box">

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                disabled={isSoldOut}
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(stock, q + 1))
                }
                disabled={isSoldOut || quantity >= stock}
              >
                +
              </button>

            </div>

            <button
              type="button"
              className={`pd-add-btn ${
                isSoldOut ? "disabled" : ""
              }`}
              onClick={handleAddToCart}
              disabled={isSoldOut}
            >
              {isSoldOut ? "SOLD OUT" : "ADD TO CART"}
            </button>

          </div>

          {/* BUY NOW */}
          <button
            type="button"
            className="pd-buy-now-btn"
            disabled={isSoldOut}
            onClick={handleBuyNow}
          >
            BUY NOW
          </button>

          {/* ACCORDIONS */}
          <div className="pd-accordions">

            {/* DETAILS */}
            <div className="pd-accordion-item">

              <button
                type="button"
                className="pd-accordion-header"
                onClick={() => toggleAccordion("details")}
              >
                <span>The Details</span>

                <span>
                  {openAccordion === "details" ? "⌃" : "⌄"}
                </span>
              </button>

              {openAccordion === "details" && (
                <div className="pd-accordion-body">

                  <p>
                    <strong>
                      Beyond Birth. Beyond Death. Beyond Fear.
                    </strong>
                  </p>

                  <p>{description}</p>

                  <p>
                    Crafted from premium {product.material || "fabric"},
                    it delivers quality, comfort, and everyday style.
                  </p>

                  <p>
                    RAFTAAR — Rooted in Heritage. Built for the Next Generation.
                  </p>

                </div>
              )}

            </div>

            {/* FEATURES */}
            <div className="pd-accordion-item">

              <button
                type="button"
                className="pd-accordion-header"
                onClick={() => toggleAccordion("features")}
              >
                <span>Features</span>

                <span>
                  {openAccordion === "features" ? "⌃" : "⌄"}
                </span>
              </button>

              {openAccordion === "features" && (
                <div className="pd-accordion-body">
                  <ul>
                    {features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

          </div>

        </div>

      </section>

      {/* INSPIRATION SECTION */}
      <section className="pd-split-section">

        <div className="pd-split-text">
          <h2>The Inspiration</h2>

          <p>
            {product.inspiration ||
              "Inspired by timeless design, confidence, and the spirit of the next generation."}
          </p>
        </div>

        <div className="pd-split-media hotspot-container">

          {productImages[0] && (
            <img
              src={productImages[0]}
              alt="Product Inspiration"
            />
          )}

          {hotspots.map((spot) => (
            <div
              key={spot.id}
              className="pd-hotspot-dot"
              style={{
                top: spot.top,
                left: spot.left,
              }}
              onMouseEnter={() => setActiveHotspot(spot.id)}
              onMouseLeave={() => setActiveHotspot(null)}
              onClick={() =>
                setActiveHotspot(
                  activeHotspot === spot.id ? null : spot.id
                )
              }
            >
              {activeHotspot === spot.id && (
                <div className="pd-hotspot-tooltip">
                  {spot.text}
                </div>
              )}
            </div>
          ))}

        </div>

      </section>

      {/* PRODUCT SPECIFICATIONS */}
      <section className="pd-spec-section">

        <h2>The Details</h2>

        <div className="pd-spec-table">

          <div className="pd-spec-row">
            <span className="spec-label">Material:</span>
            <span className="spec-value">
              {product.material || "Premium Cotton"}
            </span>
          </div>

          <div className="pd-spec-row">
            <span className="spec-label">Stock:</span>
            <span className="spec-value">
              {isSoldOut ? "Out of Stock" : `${stock} Units`}
            </span>
          </div>

          <div className="pd-spec-row">
            <span className="spec-label">SKU:</span>
            <span className="spec-value">
              {product.sku || `RAF-${product._id}`}
            </span>
          </div>

          <div className="pd-spec-row">
            <span className="spec-label">Weight:</span>
            <span className="spec-value">
              {product.weight || "280 g"}
            </span>
          </div>

          <div className="pd-spec-row">
            <span className="spec-label">Product Type:</span>
            <span className="spec-value">
              {product.category}
            </span>
          </div>

        </div>

      </section>

      {/* UP CLOSE SECTION */}
      <section className="pd-upclose-section">

        <div className="story-row reverse-mobile">

          <div className="story-text">
            <h2>UP CLOSE</h2>

            <p>
              Every stitch, every detail, and every design is crafted
              with purpose. Explore the quality, craftsmanship, and
              signature style that make every Raftaar piece stand out.
            </p>
          </div>

          <div className="story-media-wrapper frame-left">
            <img
              src={bottom}
              alt="Mindset maroon hoodie detail"
            />
          </div>

        </div>

      </section>

      <section className="pd-collections-section">

        <h2 className="pd-collections-heading">
          EXPLORE OUR COLLECTIONS
        </h2>

        <Collections />

      </section>

    </div>
  );
};

export default ProductDetail;

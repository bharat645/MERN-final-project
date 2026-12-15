
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { products } from "../Data/Product";
import "./ProductDetail.css";
import Collections from "../Components/colllections/collection";
import bottom from "../../public/images/detailpage.png"
import { useNavigate } from "react-router-dom";

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const productImages = product
    ? product.images?.length
      ? product.images
      : [product.image]
    : [];
const navigate = useNavigate();
  const sizes = product?.sizes || ["XS", "S", "M", "L", "XL"];
  const colors = product?.colors || ["Black"];

  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("details");
  const [activeHotspot, setActiveHotspot] = useState(null);

  useEffect(() => {
    setSelectedImgIndex(0);
    setSelectedSize(sizes[0]);
    setSelectedColor(colors[0]);
    setQuantity(1);
    setOpenAccordion("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!product) {
    return (
      <div className="pd-not-found">
        <h2>Product Not Found</h2>
        <p>This product is not available.</p>
      </div>
    );
  }

  const isBag = product.category === "Bag";
  const isSoldOut =
    product.stock === 0 || product.status === "Sold Out";

  const stock = Number(product.stock) || 0;
  const handleAddToCart = () => {
    if (isSoldOut || !onAddToCart) return;

    onAddToCart({
      ...product,
      selectedSize: isBag ? null : selectedSize,
      selectedColor,
      quantity,
    });
  };

  const description =
    typeof product.description === "string"
      ? product.description
      : Array.isArray(product.description)
        ? product.description.join(" ")
        : "Premium quality product by RAFTAAR.";

  const features = Array.isArray(product.features)
    ? product.features
    : ["Premium Quality", "Comfortable Fit", "Durable Material"];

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

  const handlePrevImg = () => {
    setSelectedImgIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const handleNextImg = () => {
    setSelectedImgIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  const toggleAccordion = (section) => {
    setOpenAccordion((prev) =>
      prev === section ? "" : section
    );
  };

  return (
    <div className="product-detail-page">

      {/* MAIN PRODUCT SECTION */}

      <section className="pd-main-container">

        <div className="pd-gallery">

          <div className="pd-thumbnails">
            {productImages.map((img, index) => (
              <div
                key={index}
                className={`pd-thumb-item ${selectedImgIndex === index ? "active" : ""
                  }`}
                onClick={() => setSelectedImgIndex(index)}
              >
                <img src={img} alt={`${product.name} ${index + 1}`} />
              </div>
            ))}
          </div>

          <div className="pd-main-image-box">
            <img
              src={productImages[selectedImgIndex]}
              alt={product.name}
            />

            {productImages.length > 1 && (
              <>
                <button
                  className="pd-slider-arrow left"
                  onClick={handlePrevImg}
                >
                  &#8249;
                </button>

                <button
                  className="pd-slider-arrow right"
                  onClick={handleNextImg}
                >
                  &#8250;
                </button>
              </>
            )}
          </div>

        </div>


        <div className="pd-info">

          <h1 className="pd-title">{product.name}</h1>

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
                  SKU: {product.sku || `RAF-${product.id}`}
                </span>
              </div>

              <div className="pd-size-grid">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`pd-size-btn ${selectedSize === size ? "active" : ""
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
                  className={`pd-color-box ${selectedColor === color ? "active" : ""
                    }`}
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
              className={`stock-dot ${isSoldOut ? "low" : "in"
                }`}
            />

            {isSoldOut
              ? "Sold Out"
              : `${stock} In Stock`}
          </div>

<div className="pd-action-row">
  <div className="pd-qty-box">
    <button
      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
      disabled={isSoldOut}
    >
      -
    </button>

    <span>{quantity}</span>

    <button
      onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
      disabled={isSoldOut || quantity >= stock}
    >
      +
    </button>
  </div>

  <button
    className={`pd-add-btn ${isSoldOut ? "disabled" : ""}`}
    onClick={handleAddToCart}
    disabled={isSoldOut}
  >
    {isSoldOut ? "SOLD OUT" : "ADD TO CART"}
  </button>
</div>

<button
  className="pd-buy-now-btn"
  disabled={isSoldOut}
   onClick={() => {
    onAddToCart(product);
    navigate("/checkout");}}
>
  BUY NOW
</button>

<div className="pd-accordions">

              <div className="pd-accordion-item">
                <button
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

              <div className="pd-accordion-item">
                <button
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


      <section className="pd-split-section">

        <div className="pd-split-text">
          <h2>The Inspiration</h2>

          <p>
            {product.inspiration ||
              "Inspired by timeless design, confidence, and the spirit of the next generation."}
          </p>
        </div>

        <div className="pd-split-media hotspot-container">

          <img src={productImages[0]} alt="Product Inspiration" />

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
              {product.sku || `RAF-${product.id}`}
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


      <section className="pd-upclose-section">
        <div className="story-row reverse-mobile">
          <div className="story-text">
            <h2>UP CLOSE</h2>
            <p>
              Every stitch, every detail, and every design is crafted with purpose. Explore the quality, craftsmanship, and signature style that make every Raftaar piece stand out.
            </p>

          </div>
          <div className="story-media-wrapper frame-left">
            <img src={bottom} alt="Mindset maroon hoodie detail" />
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

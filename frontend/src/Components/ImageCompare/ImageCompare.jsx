import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./ImageCompare.css";

function ImageCompare({
  leftImage,
  rightImage,
  title,
  description,
  buttonText = "SHOP NOW",
  reverse = false,
  productId,
}) {
  const [position, setPosition] = useState(50);
  const navigate = useNavigate(); // 3. Initialize karein

  return (
    <section className={`image-compare-section ${reverse ? "reverse" : ""}`}>
      <div className="compare-container">
        <img src={leftImage} alt="Product" className="compare-image" />
        <div
          className="compare-overlay"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img src={rightImage} alt="Product" className="compare-image" />
        </div>
        <div className="compare-line" style={{ left: `${position}%` }}>
          <div className="compare-handle">
            <span>‹</span>
            <span>›</span>
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="compare-range"
        />
      </div>

      <div className="compare-content">
        <div className="compare-text-box">
          <h2>{title}</h2>
          <p>{description}</p>

          <button
            onClick={() => navigate(`/products/${productId}`)}
            className="shop-btn"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ImageCompare;

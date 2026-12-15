
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UseHero.css";

const UseHero = ({
  title,
  description,
  image,
  buttonText,
  buttonLink,
  showButton = true,
  height = "80vh",
}) => {
  const [showPromo, setShowPromo] = useState(true);
  const navigate = useNavigate();

  const handleBtnClick = () => {
    if (buttonLink) {
      navigate(buttonLink);
    }
  };

  return (
    <section
      className="hero-container"
      style={{
        backgroundImage: image ? `url(${image})` : "none",
        minHeight: height,
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        {title && <h1 className="hero-title">{title}</h1>}

        {description && (
          <p className="hero-subtitle">{description}</p>
        )}

        {showButton && buttonText && (
          <button className="hero-btn" onClick={handleBtnClick}>
            {buttonText}
          </button>
        )}
      </div>

     
    </section>
  );
};

export default UseHero;

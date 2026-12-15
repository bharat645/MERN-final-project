
import React from "react";
import "./ShopTheLook.css";

const ShopTheLook = ({
  image,
  title = "Every Detail Matters",
  description,
  highlights = [],
  buttonText = "MORE DETAILS",
  onButtonClick,
  imagePosition = "left",
  sectionTitle = "SHOP THE LOOK",
}) => {
  return (
    <section className="shop-look">

      {sectionTitle && <h2>{sectionTitle}</h2>}

      <div className={`shop-look-content image-${imagePosition}`}>

        <div className="look-image">
          <img src={image} alt={title} />
        </div>

        <div className="look-info">
          <h3>{title}</h3>

          <p>{description}</p>

          {highlights.length > 0 && (
            <>
              <h4>Highlights</h4>

              <ul>
                {highlights.map((item, index) => (
                  <li key={index}>✓ {item}</li>
                ))}
              </ul>
            </>
          )}

          {buttonText && (
            <button
              type="button"
              className="details-btn"
              onClick={onButtonClick}
            >
              {buttonText}
            </button>
          )}

        </div>

      </div>
    </section>
  );
};

export default ShopTheLook;

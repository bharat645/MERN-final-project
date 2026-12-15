import React, { useState } from "react";
import "./Review.css";

import review1 from "../../assets/review1.png";
import review2 from "../../assets/review2.png";
import review3 from "../../assets/review3.png";

const Review = () => {

  const images = [review1, review2, review3];

  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImage(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  return (
    <section className="review-section">

      <h2>WHY CUSTOMERS LOVE RAFTAAR</h2>

      <div className="review-container">

        <div className="review-content">

          <div className="review-stars">
            ★★★★★
          </div>

          <span>Fashion Creator</span>

          <h3>Style Meets Comfort</h3>

          <p>
            Finally found a brand that delivers both style
            and comfort. The oversized fit is exactly what
            I was looking for, and the quality is better
            than many premium brands I've tried.
          </p>

          <div className="review-product">
            Product: <a href="/shop">MINDSET Hoodie</a>
          </div>

        </div>


        <div className="review-gallery">

          <div className="review-arrows">

            <button onClick={prevImage}>❮</button>

            <button onClick={nextImage}>❯</button>

          </div>

          <img
            src={images[activeImage]}
            alt="Customer favourite hoodie"
            className="review-main-image"
          />


          <div className="review-thumbnails">

            {images.map((image, index) => (

              <img
                key={index}
                src={image}
                alt={`Product view ${index + 1}`}
                className={
                  activeImage === index ? "selected" : ""
                }
                onClick={() => setActiveImage(index)}
              />

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Review;
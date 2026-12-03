
import React from "react";
import Look from "../../assets/look.png";
import "./ShopTheLook.css";

const ShopTheLook = () => {
  return (
    <section className="shop-look">

      <h2>SHOP THE LOOK</h2>

      <div className="shop-look-content">

        <div className="look-image">
          <img src={Look} alt="Shop the look" />
        </div>


        <div className="look-info">

          <h3>Every Detail Matters</h3>

          <p>
            Build your everyday wardrobe with Raftaar's signature streetwear.
            Featuring premium oversized T-shirts and heavyweight hoodies,
            each piece is crafted from high-quality fabrics with modern
            silhouettes and exclusive designs that combine comfort,
            confidence, and timeless style.
          </p>

          <h4>Highlights</h4>

          <ul>
            <li>Premium Cotton Fabrics</li>
            <li>Oversized & Relaxed Fits</li>
            <li>Exclusive Graphic Artwork</li>
            <li>Designed for Everyday Wear</li>
          </ul>

          <button className="details-btn">
            MORE DETAILS
          </button>

        </div>

      </div>

    </section>
  );
};

export default ShopTheLook;

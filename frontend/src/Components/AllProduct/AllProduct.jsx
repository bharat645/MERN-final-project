
import React from "react";
import { useLocation } from "react-router-dom";
import ProductSection from "../../Components/ProductCart/ProductSetion";
import Collections from "../colllections/collection";
import "./AllProduct.css";

import hoodieBanner from "../../assets/Hoodies1.png";
import teeBanner from "../../assets/Tshirt1.png";
import allBanner from "../../assets/story3.png";

const AllProduct = () => {
  const location = useLocation();

  const rawPath =
    location.pathname.split("/").filter(Boolean).pop()?.toLowerCase() || "all";

  const cleanPath = rawPath.replace(/-/g, "");

  const categoryMap = {
    shop: "all",
    allproducts: "all",
    all: "all",
    hoodies: "Hoodie",
    hoodie: "Hoodie",
    tees: "T-Shirt",
    tshirts: "T-Shirt",
    tshirt: "T-Shirt",
    bags: "Bag",
    bag: "Bag",
  };

  const category = categoryMap[cleanPath] || "all";

  const collectionData = {
    all: {
      title: "All Products",
      banner: allBanner,
      description:
        "Explore Raftaar's complete streetwear collection. Rooted in heritage and crafted with heavyweight fabrics, every piece is designed for everyday comfort, confidence, and timeless style.",
    },

    Hoodie: {
      title: "Hoodies",
      banner: hoodieBanner,
      description:
        "Discover Raftaar's premium hoodie collection, crafted for those who value comfort, confidence, and timeless streetwear. Made from heavyweight fabrics with oversized silhouettes and premium craftsmanship.",
    },

    "T-Shirt": {
      title: "T-Shirts",
      banner: teeBanner,
      description:
        "Elevate your daily rotation with our oversized and essential tees. Breathable heavyweight cotton paired with bold cultural graphics and minimal detailing.",
    },

    Bag: {
      title: "Handcrafted Carry Bags",
      banner: allBanner,
      description:
        "Carry culture every day with our durable, handcrafted tote and carry bags. Built for utility, strength, and effortless street style.",
    },
  };

  const currentCollection =
    collectionData[category] || collectionData.all;

  return (
    <div className="all-products-page">

      <div
        className="collection-hero"
        style={{
          backgroundImage: `url(${currentCollection.banner})`,
        }}
      >
        <div className="collection-hero-overlay">
          <h2>{currentCollection.title}</h2>
        </div>
      </div>

      <div className="collection-description">
        <p>{currentCollection.description}</p>
      </div>

      <ProductSection
        category={category}
        layout="grid"
      />

      <div className="bottom-collections">
        <Collections />
      </div>

    </div>
  );
};

export default AllProduct;

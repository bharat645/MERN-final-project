import React from "react";
import "./Craftsmanship.css";
import hoodieIcon from "../../assets/hoodie-icon.png"
import tshirtIcon from "../../assets/tshirt-icon.png";
import craftIcon from "../../assets/craft-icon.png";
import designIcon from "../../assets/design-icon.png";

const features = [
  {
    image: hoodieIcon,
    title: "Premium Hoodies",
    description: "420 GSM Heavyweight Hoodies",
  },
  {
    image: tshirtIcon,
    title: "Premium Tees",
    description: "280 GSM Premium Tees",
  },
  {
    image: craftIcon,
    title: "Craftsmanship",
    description: "Premium Embroidery & Screen Printing",
  },
  {
    image: designIcon,
    title: "Design",
    description: "Designed in Australia",
  },
];

const Craftsmanship = () => {
  return (
    <section className="craftsmanship">
      
      <div className="craft-header">
        <h2>Craftsmanship You Can Trust</h2>

        <p>
          Discover the features that make our products exceptional
        </p>
      </div>

      <div className="features-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-image">
              <img
                src={feature.image}
                alt={feature.title}
              />
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Craftsmanship;
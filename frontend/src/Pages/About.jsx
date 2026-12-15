
import React from "react";
import shopBanner from "../assets/shop-cover-photo.avif";
import "./About.css";
import UseHero from "../Components/UseHero/UseHero";
import Herobanner from "../../public/images/al-products.png"
import BrandStory from "../Components/BrandStory/BrandStory";

const Shop = () => {
  return (
    <><UseHero
  title="About Us"
  description="Crafting Premium Streetwear Inspired by Culture, Confidence, and Creativity."
  image={shopBanner}
  showButton={false}
  height="60vh"
/>


      <section className="about-content">
        <h2>CRAFTED FOR CONFIDENCE</h2>

        <p>
          More Than Clothing. A Story You Wear. RAFTAAR was born from a
          simple belief: Clothing should mean something.
        </p>

        <p>
          In a world filled with fast fashion and passing trends, we wanted
          to create pieces that carry identity, culture, and purpose.
          Not just garments that are worn for a season, but pieces that
          tell a story and become part of a person’s journey.
        </p>

        <p>
          The name RAFTAAR means movement. Progress. The drive to keep
          moving forward while staying connected to where you came from.
        </p>

        <p>
          Our roots are deeply connected to Punjabi heritage, family
          values, resilience, and the spirit of a community that has
          always carried its traditions with pride.
        </p>

        <p>
          RAFTAAR is our way of honouring that legacy while speaking
          to a new generation.
        </p>

        <p>
          Every design begins with a story. Whether inspired by culture,
          identity, strength, or everyday life, each piece is created
          with intention.
        </p>

        <p>
          Quality is at the heart of everything we do. Every garment
          is made to be worn, lived in, and remembered.
        </p>

        <p>
          But above all, RAFTAAR is about people. It is about the
          families who support us and every individual who chooses
          to wear our story.
        </p>
      </section>

     <UseHero
  title=""
  description="
From the first stitch to the final detail, every Raftaar product is made to inspire confidence. We create clothing that blends premium craftsmanship with bold, meaningful design.

"
  image={Herobanner}
  buttonText="Shop Now"
  buttonLink="/Shop"
  showButton={true}
  promoText="Special Offer"
  height="80vh"
/>
<BrandStory/>
    </>
  );
};

export default Shop;

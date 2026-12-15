
import React from "react";
import shopBanner from "../assets/story1.png";
import UseHero from "../Components/UseHero/UseHero";
import Collections from "../Components/colllections/collection";

const Shop = () => {
  return (
    <>
    <UseHero
  title="OUR COLLECTIONS"
  description="Explore our entire range of products."
  image={shopBanner}
  showButton={false}
  height="60vh"
/>
<Collections/>

    </>
  );
};

export default Shop;

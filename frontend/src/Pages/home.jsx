import { useNavigate } from "react-router-dom";
import Hero from "../Components/Hero/Hero";
import ProductInfo from "../Components/ProductInfo/ProductInfo";
import StorySection from "../Components/StorySection/Storysection";
import Craftsmanship from "../Components/Craftsmanship/Craftsmanship";
import About from "../Components/AboutUs/AboutUs";
import Review from "../Components/Review/Review";

import tshirt1 from "../assets/Tshirt1.png";
import tshirt2 from "../assets/Tshirt2.png";
import hoodie1 from "../assets/Hoodies1.png";
import hoodie2 from "../assets/hoodies2.png";
import Collections from "../Components/colllections/collection";
import ImageCompare from "../Components/ImageCompare/ImageCompare";
import ProductSection from "../Components/ProductCart/ProductSetion";

import Herobanner from "../assets/story3.png";
import UseHero from "../Components/UseHero/UseHero";
import ShopTheLook from "../Components/ShopTheLook/ShopLook";
import Look from "../assets/look.png";

function Home() {
  const navigate = useNavigate();

  const handleShopClick = () => {
    navigate("/products/6b24f9f398634a390c0e5250");
  };
  return (
    <>
      <Hero />

      <ImageCompare
        leftImage={tshirt1}
        rightImage={tshirt2}
        title="Inspired by Heritage. Designed for Today."
        description="Modern streetwear rooted in Sikh values, made with premium quality and timeless style."
        buttonText="SHOP NOW"
        productId={"6b2665e192e32a5e01276439"}
      />

      <ProductInfo />

      <ProductSection layout="row" />

      
<Collections category="hoodies" />
      <StorySection />

      <ImageCompare
        leftImage={hoodie1}
        rightImage={hoodie2}
        title="Premium from Every Perspective"
        description="From the minimalist front to the bold statement back, every detail is designed with purpose. Crafted using premium materials and contemporary styling."
        buttonText="SHOP NOW"
        reverse={true}
        productId="6b24f9f398634a390c0e5250"
      />

      <ShopTheLook
        image={Look}
        imagePosition="left"
        title="Every Detail Matters"
        description="Build your everyday wardrobe with Raftaar's signature streetwear. Featuring premium oversized T-shirts and heavyweight hoodies, each piece is crafted from high-quality fabrics with modern silhouettes and exclusive designs that combine comfort, confidence, and timeless style."
        highlights={[
          "Premium Cotton Fabrics",
          "Oversized & Relaxed Fits",
          "Exclusive Graphic Artwork",
          "Designed for Everyday Wear",
        ]}
        buttonText="MORE DETAILS"
                onButtonClick={handleShopClick}

      />

      <Craftsmanship />
      <About />

      <UseHero
        title="Welcome to Our Store"
        description="Explore our latest collection"
        image={Herobanner}
        buttonText="Shop Now"
        buttonLink="/Shop"
        showButton={true}
        promoText="Special Offer"
        height="80vh"
      />

      <Review />
    </>
  );
}

export default Home;

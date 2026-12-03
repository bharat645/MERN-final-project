import AnnouncementBar from "../Components/AnnouncementBar/AnnouncementBar";
import Hero from "../Components/Hero/Hero"
import ProductInfo from "../Components/ProductInfo/ProductInfo"
import StorySection from "../Components/StorySection/Storysection";
import ShopTheLook from "../Components/ShopTheLook/ShopLook";
import Craftsmanship from "../Components/Craftsmanship/Craftsmanship";
import About from "../Components/AboutUs/AboutUs";

function Home() {
  return (

    <>
      <Hero />

     
      <ProductInfo />
      <StorySection />
     
      <ShopTheLook />
      <Craftsmanship/>
      <About/>

    </>
  );
}

export default Home;
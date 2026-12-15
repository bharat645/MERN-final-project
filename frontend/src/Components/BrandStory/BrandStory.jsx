import React from "react";
import "./BrandStory.css";
import bannerTop from "../../../public/images/aboutleft.png";
import bannerBottom from "../../../public/images/aboutright.png";

const BrandStory = () => {
  return (
    <section className="brand-story">
      <div className="story-intro">
        <h2>DESIGNED TO MOVE WITH YOU</h2>
        <p>
          Whether you&apos;re on the streets, at college, or out with friends,
          Raftaar is made for every moment. Premium craftsmanship and modern
          design come together to create clothing you&apos;ll reach for every day.
        </p>
      </div>

      <div className="story-row">
        <div className="story-media-wrapper frame-right">
          <img src={bannerTop} alt="Raftaar streetwear model" />
        </div>
        <div className="story-text">
          <h2>BEYOND FASHION</h2>
          <p>
            Raftaar isn&apos;t just about what you wear—it&apos;s about how you
            express yourself. Designed for everyday confidence, our collections
            blend contemporary design with premium quality to create streetwear
            that leaves a lasting impression.
          </p>
        </div>
      </div>

      <div className="story-row reverse-mobile">
        <div className="story-text">
          <h2>MADE FOR EVERY JOURNEY</h2>
          <p>
            Every day is an opportunity to express who you are. Our premium
            oversized hoodies and graphic T-shirts are crafted for those who
            value comfort, quality, and style without compromise.
          </p>
          <p className="sub-note">
            Because confidence never goes out of fashion.
          </p>
        </div>
        <div className="story-media-wrapper frame-left">
          <img src={bannerBottom} alt="Mindset maroon hoodie detail" />
        </div>
      </div>

      <div className="story-cta">
        <h2>RAFTAAR: WEAR YOUR CONFIDENCE</h2>
        <p>
          Discover premium oversized hoodies, graphic T-shirts, and timeless
          streetwear crafted with exceptional quality and comfort. Explore
          collections designed to inspire confidence, celebrate individuality,
          and elevate your everyday style.
        </p>
        <p className="cta-tagline">
          This is only the beginning. Thank you for being here.
          <br />
          Rooted in Heritage. Built for the Next Generation.
        </p>
        <a href="/shop" className="shop-btn">
          SHOP NOW
        </a>
      </div>
    </section>
  );
};

export default BrandStory;

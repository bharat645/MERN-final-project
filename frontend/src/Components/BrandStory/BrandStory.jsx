
import React from "react";
import "./BrandStory.css";
import bannerTop from "../../../public/images/aboutleft.png";
import bannerBottom from "../../../public/images/aboutright.png";

 export const StoryRow = ({
  image,
  alt,
  title,
  description,
  reverse = false,
  note,
}) => {
  return (
    <div className={`story-row ${reverse ? "reverse-mobile" : ""}`}>
      {reverse ? (
        <>
          <div className="story-text">
            <h2>{title}</h2>
            <p>{description}</p>
            {note && <p className="sub-note">{note}</p>}
          </div>

          <div className="story-media-wrapper frame-left">
            <img src={image} alt={alt} />
          </div>
        </>
      ) : (
        <>
          <div className="story-media-wrapper frame-right">
            <img src={image} alt={alt} />
          </div>

          <div className="story-text">
            <h2>{title}</h2>
            <p>{description}</p>
            {note && <p className="sub-note">{note}</p>}
          </div>
        </>
      )}
    </div>
  );
};

const BrandStory = () => {
  return (
    <section className="brand-story">

      <div className="story-intro">
        <h2>DESIGNED TO MOVE WITH YOU</h2>
        <p>
          Whether you're on the streets, at college, or out with friends,
          Raftaar is made for every moment. Premium craftsmanship and modern
          design come together to create clothing you'll reach for every day.
        </p>
      </div>

      <StoryRow
        image={bannerTop}
        alt="Raftaar streetwear model"
        title="BEYOND FASHION"
        description="Raftaar isn't just about what you wear—it's about how you express yourself. Designed for everyday confidence, our collections blend contemporary design with premium quality to create streetwear that leaves a lasting impression."
      />

      <StoryRow
        image={bannerBottom}
        alt="Mindset maroon hoodie detail"
        title="MADE FOR EVERY JOURNEY"
        description="Every day is an opportunity to express who you are. Our premium oversized hoodies and graphic T-shirts are crafted for those who value comfort, quality, and style without compromise."
        note="Because confidence never goes out of fashion."
        reverse
      />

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

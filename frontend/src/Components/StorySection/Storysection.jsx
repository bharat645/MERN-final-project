import React from "react";
import "./StorySection.css";

import image1 from "../../assets/story1.png";
import image2 from "../../assets/story2.png";
import image3 from "../../assets/story3.png";

const StorySection = () => {
  const stories = [
    {
      image: image1,
      title: "Heritage Collection",
      description: "Timeless pieces inspired by classic design",
    },
    {
      image: image2,
      title: "Women Collection",
      description: "Elegant styles for the modern woman",
    },
    {
      image: image3,
      title: "Essentials",
      description: "Everyday staples for your wardrobe",
    },
  ];

  return (
    <section className="story-section">

      <div className="story-heading">
        <h2>Our Story</h2>

        <p>
          RAFTAAR is a Punjabi streetwear brand inspired by heritage,
          identity, and modern culture. Every piece is designed to
          carry a story, not just a logo
        </p>
      </div>

      <div className="story-cards">
        {stories.map((story, index) => (
          <div className="story-card" key={index}>

            <div className="story-image">
              <img src={story.image} alt={story.title} />
            </div>

            <h3>{story.title}</h3>

            <p>{story.description}</p>

          </div>
        ))}
      </div>

    </section>
  );
};

export default StorySection;
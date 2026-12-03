import React from "react";
import "./About.css";
import Aboutimg from "../../assets/aboutpic.png"

const About = () => {
  return (
    <section className="about-section">

      <div className="about-content">
        <span className="about-label">ABOUT US</span>

        <h2>
          Crafting Excellence Since
          <br />
          Day One
        </h2>

        <p>
          RAFTAAR was born from a desire to stay connected to our roots while
          moving confidently toward the future. Inspired by heritage, culture,
          and the stories passed down through generations, we create premium
          streetwear that carries meaning beyond fashion.
        </p>

        <p>
          Every piece is thoughtfully designed to blend quality craftsmanship,
          modern style, and cultural identity—allowing you to wear where you
          come from with pride.
        </p>

        <p>
          RAFTAAR is more than clothing. It’s a connection to home, a
          celebration of heritage, and a reminder that no matter how far we
          go, our roots travel with us.
        </p>
      </div>


      <div className="about-image-wrapper">


        <img
          src={Aboutimg}
          alt="RAFTAAR"
          className="about-image"
        />

      </div>


    </section>
  );
};

export default About;
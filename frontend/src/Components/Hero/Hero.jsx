import React from 'react'
import "./Hero.css"
import heroLeft from "../../assets/leftHero.webp"
import heroright from "../../assets/rightHero.webp"
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      <div className="hero-left">
        <img src={heroLeft} alt="heroLeft" />
        <div>
          <h3 className='hero-left-title'> ROOTED IN HERITAGE </h3>
          <p className='hero-left-para'> Built for the Next Generation </p>
          <button 
            onClick={() => navigate("/hoodies")} 
            className='hero-left-btn'
          >
            SHOP HOODIES
          </button>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroright} alt="heroright" />
        <div>
          <h3 className='hero-right-title'> MADE TO STAND OUT </h3>
          <p className='hero-right-para'> Fresh drops inspired by modern street culture. </p>
          <button 
            onClick={() => navigate("/tees")} 
            className='hero-right-btn'
          >
            SHOP TEES
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero

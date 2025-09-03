import React from 'react';
import '../../assets/css/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="subtitle">
            <span className="crispy-text">Crispy, Ferry Bite Taste</span>
          </div>
          
          <div className="main-title">
            <div className="hot-spicy">HOT SPICY</div>
            <div className="chicken-burger">CHIKEN<br/>BURGER</div>
          </div>

          <div className="offer">
            <span className="limited-offer">Limited Offer / $5</span>
          </div>

          <button className="order-button">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
import React from "react";
import "../../assets/css/makeofer.css";
import { FaDrumstickBite, FaPizzaSlice, FaHamburger } from "react-icons/fa";

const MakeOffer = () => {
  return (
    <section className="offer-section">
      <div className="offer-container">
        {/* القسم الأيسر */}
        <div className="offer-text">
          <p className="offer-subtitle">CRISPY, EVERY BITE TASTE</p>
          <h2 className="offer-title">
            Trending Food Combo <br /> Offer Less <span>20%</span>
          </h2>
          <p className="offer-desc">
            A team of dreamers and doers building unique interactive music and
            art festivals.
          </p>

          <div className="offer-list">
            <div className="offer-item">
              <FaDrumstickBite className="offer-icon" />
              <p>30% Off 4pcs Hot Crispy & 1 Pc Wing</p>
            </div>

            <div className="offer-item highlight">
              <FaPizzaSlice className="offer-icon" />
              <p>20% Off Tasty Pizza With Drink</p>
            </div>

            <div className="offer-item">
              <FaHamburger className="offer-icon" />
              <p>2pcs Hamburger With Drinks & Sauce</p>
            </div>
          </div>
        </div>

        {/* القسم الأيمن */}
        <div className="offer-image"></div>
      </div>
    </section>
  );
};

export default MakeOffer;

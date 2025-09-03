import React from 'react';
import '../assets/css/Footer.css';
import { FaFacebookF, FaInstagram, FaTripadvisor } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* القسم العلوي */}
        <div className="footer-top">
          <div className="brand-section">
            <h2 className="footer-logo">TesteNest</h2>
            <div className="opening-hours">
              <p>Tuesday – Saturday: 12:00pm – 23:00pm</p>
              <p>Closed on Sunday</p>
            </div>
            <div className="tripadvisor-rating">
              <FaTripadvisor className="tripadvisor-icon" />
              <span>5 star rated on TripAdvisor</span>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-sections">
            <div className="footer-column">
              <h3>About</h3>
              <ul>
                <li><a href="#">Fredoka One</a></li>
                <li><a href="#">Special Dish</a></li>
                <li><a href="#">Reservation</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Menu</h3>
              <ul>
                <li><a href="#">Steaks</a></li>
                <li><a href="#">Burgers</a></li>
                <li><a href="#">Coccials</a></li>
                <li><a href="#">Bar B Q</a></li>
                <li><a href="#">Desserts</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Newsletter</h3>
              <p>Get recent news and updates.</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Email Address" />
                <button type="submit">Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        {/* الخط الفاصل */}
        <div className="footer-divider-full"></div>

        {/* القسم السفلي */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>© 2025 TesteNest | All shownstc3 Themes</p>
          </div>
          
          <div className="social-links">
            <span>Facebook</span>
            <span>Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
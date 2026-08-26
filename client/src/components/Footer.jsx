import "../assets/css/Footer.css";
import logo from "../assets/images/logo/isb-eventora-logo.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row gy-5">

          {/* Column 1 */}

          <div className="col-lg-4">

            <img
              src={logo}
              alt="ISB Eventora"
              className="footer-logo"
            />

            <p className="footer-text">
              ISB Eventora specializes in creating unforgettable celebrations with elegant decorations, creative planning, and personalized event management for every special occasion.
            </p>

          </div>

          {/* Column 2 */}

          <div className="col-lg-2">

            <h4>Quick Links</h4>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/booking">Booking</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>

          </div>

          {/* Column 3 */}

          <div className="col-lg-3">

            <h4>Our Services</h4>

            <ul className="footer-links">
              <li>Wedding Planning</li>
              <li>Birthday Celebration</li>
              <li>Baby Shower</li>
              <li>Anniversary</li>
              <li>Custom Events</li>
            </ul>

          </div>

          {/* Column 4 */}

          <div className="col-lg-3">

            <h4>Contact Information</h4>

            <ul className="footer-links">
              <li>📍 Surat, Gujarat</li>
              <li>📧 info@isbeventora.com</li>
              <li>📞 +91 98765 43210</li>
            </ul>

          </div>

        </div>

        <hr className="footer-line" />

        <div className="footer-bottom">
          © 2026 ISB Eventora | BCA Final Project | All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;
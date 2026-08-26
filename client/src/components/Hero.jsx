import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/Hero.css";
import heroImage from "../assets/images/hero/hero-banner.png";

function Hero() {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">

        <div className="container">

          <div className="row align-items-center h-100">

            {/* Left Side */}

            <div className="col-lg-8 hero-content">

              <h1>
                Celebrate Every Moment
                <br />
                <span className="brand-name">With ISB Eventora</span>
            </h1>

              <p>
                  Luxury decorations and unforgettable celebrations <br />
                  for every special occasion.
              </p>

              <div className="hero-buttons">

                <Link to="/booking" className="btn btn-primary btn-lg me-3">
                    Book Now
                </Link>

                <Link to="/events" className="btn btn-outline-light btn-lg">
                    Explore Events
                </Link>

              </div>

            </div>

            {/* Right Side */}

            <div className="col-lg-6"></div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
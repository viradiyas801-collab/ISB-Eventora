import "../assets/css/About.css";
import aboutImage from "../assets/images/about/about-image.png";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about-section">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side */}

          <div className="col-lg-6">

            <img
            src={aboutImage}
            alt="ISB Eventora"
            className="about-image"
            />

          </div>

          {/* Right Side */}

          <div className="col-lg-6">

            {/* <span className="about-tag">
              ABOUT US
            </span> */}

            <h5 className="section-title">ABOUT US</h5>

            <h2 className="about-title">
              We Make Every Celebration Memorable
            </h2>

            <p className="about-text">
              ISB Eventora specializes in creating unforgettable
              weddings, birthdays, baby showers, engagements,
              anniversaries and custom events with premium
              decoration and professional planning.
            </p>

            <ul className="about-list">

              <li>Professional Event Planning</li>

              <li>Premium Decoration</li>

              <li>Affordable Packages</li>

              <li>Customer Satisfaction</li>

            </ul>

            <Link to="/about" className="btn">
                Read More
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
import "../assets/css/Services.css";
import wedding from "../assets/images/services/wedding.png";
import birthday from "../assets/images/services/birthday.png";
import babyShower from "../assets/images/services/baby-shower.png";
import engagement from "../assets/images/services/engagement.png";
import anniversary from "../assets/images/services/anniversary.png";
import customEvent from "../assets/images/services/custom-event.png";

function Services() {
  return (
    <section className="services-section py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h5 className="section-title">OUR EXPERTISE</h5>
          <h2 className="services-heading">Our Services</h2>

          <p className="services-subtitle">
            We create unforgettable events with creativity,
            elegance and perfection.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                <img src={wedding} alt="Wedding" />
              </div>

              <h4>Wedding</h4>

              <p>
                Beautiful wedding planning with premium decoration
                and memorable experiences.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                  <img src={birthday} alt="Birthday" />
              </div>

              <h4>Birthday</h4>

              <p>
                Creative birthday celebrations for kids and adults
                with unique themes.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                  <img src={babyShower} alt="Baby Shower" />
              </div>

              <h4>Baby Shower</h4>

              <p>
                Elegant baby shower decorations with customized
                themes and planning.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                <img src={engagement} alt="Engagement" /> 
              </div>

              <h4>Engagement</h4>

              <p>
                Romantic engagement events with premium décor
                and perfect arrangements.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                <img src={anniversary} alt="Anniversary" />
              </div>

              <h4>Anniversary</h4>

              <p>
                Celebrate every anniversary with stylish decoration
                and unforgettable moments.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div className="service-icon">
                <img src={customEvent} alt="Custom Event" />
              </div>

              <h4>Custom Events</h4>

              <p>
                Personalized event planning for every special
                celebration according to your needs.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;

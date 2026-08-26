import "../assets/css/WhyChoose.css";

import experiencedTeam from "../assets/images/icons/experienced-team.png";
import creativeDecoration from "../assets/images/icons/creative-decoration.png";
import onTimeService from "../assets/images/icons/on-time-service.png";
import customerSatisfaction from "../assets/images/icons/customer-satisfaction.png";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="container">

        <div className="text-center mb-5">

          {/* <span className="section-tag">
            WHY CHOOSE US
          </span> */}
          <h5 className="section-title">WHY CHOOSE US</h5>

          <h2 className="whychoose-h2 mt-3">
            Why Choose ISB Eventora?
          </h2>

          <p className="section-subtitle">
            We create unforgettable celebrations with creativity,
            premium decoration and perfect event planning.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-lg-3 col-md-6">

            <div className="why-card">
              
                <img
                  src={experiencedTeam}
                  alt="Experienced Team"
                  className="why-icon"
                />

              <h4>Experienced Team</h4>

              <p>
                Professional planners with years of event management experience.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <img
                src={creativeDecoration}
                alt="Creative Decoration"
                className="why-icon"
              />

              <h4>Creative Decoration</h4>

              <p>
                Elegant themes and premium decoration for every celebration.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <img
                src={onTimeService}
                alt="On-Time Service"
                className="why-icon"
              />

              <h4>On-Time Service</h4>

              <p>
                Every event is delivered on schedule without compromise.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="why-card">

              <img
                src={customerSatisfaction}
                alt="Customer Satisfaction"
                className="why-icon"
              />

              <h4>Customer Satisfaction</h4>

              <p>
                We focus on creating memorable moments with complete satisfaction.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;
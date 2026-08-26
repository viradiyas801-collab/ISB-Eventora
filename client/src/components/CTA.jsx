import "../assets/css/CTA.css";
import { Link } from "react-router-dom";

function CTA() {
    return (

        <section className="cta-section">

            <div className="container">

                <div className="cta-box">

                    <h5 className="section-title">
                        LET'S CELEBRATE
                    </h5>

                    <h2>
                        Ready To Plan Your Dream Event?
                    </h2>

                    <p>
                        From elegant weddings to memorable birthdays and corporate
                        celebrations, ISB Eventora creates unforgettable experiences
                        with premium decoration and professional event management.
                    </p>

                    <Link to="/booking" className="cta-btn">
                        Book Your Event
                    </Link>

                </div>

            </div>

        </section>

    );
}

export default CTA;
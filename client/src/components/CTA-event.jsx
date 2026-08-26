import "../assets/css/CTA.css";
import { Link } from "react-router-dom";

function CTA({

    title,
    subtitle,
    button1,
    button2

}) {

    return (

        <section className="cta-section">

            <div className="container">

                <div className="cta-box">

                    <h2>{title}</h2>

                    <p>{subtitle}</p>

                    <div className="cta-buttons">

                        <Link to="/booking" className="btn btn-warning px-4 py-3">
                            {button1}
                        </Link>

                        <Link to="/contact" className="btn btn-outline-light px-4 py-3">
                            {button2}
                        </Link>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default CTA;
import "../assets/css/ContactBanner.css";
import contactBanner from "../assets/images/contact/contact-banner.png";

function ContactHero() {

    return (

        <section
            className="contact-hero"
            style={{
                backgroundImage: `linear-gradient(rgba(85, 85, 85, 0.65),rgba(15,23,42,.65)), url(${contactBanner})`
            }}
        >

            <div className="container">

                <div className="contact-hero-content">

                    <h5>CONTACT US</h5>

                    <h1>
                        Let's Start Planning Your Perfect Celebration
                    </h1>

                    <p>
                        Have questions or planning a special event?
                        Our team is here to help you create unforgettable memories.
                    </p>

                </div>

            </div>

        </section>

    );

}

export default ContactHero;
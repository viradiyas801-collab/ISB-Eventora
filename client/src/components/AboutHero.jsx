import "../assets/css/AboutHero.css";
import heroImage from "../assets/images/about/about-hero.png";

function AboutHero() {

    return (

        <section
            className="about-hero"
            style={{ backgroundImage: `url(${heroImage})` }}
        >

            <div className="about-overlay">

                <div className="container">

                    <div className="about-hero-content">

                        <h5>ABOUT US</h5>

                        <h1>
                            Creating Beautiful
                            <br />
                            Celebrations
                        </h1>

                        <p>
                            Discover our passion for planning unforgettable weddings,
                            birthdays, baby showers, anniversaries and custom events
                            with elegance and perfection.
                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default AboutHero;
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../assets/css/Events.css";

import banner from "../assets/images/events/events-banner.png";

import EventCategories from "../components/EventCategories";
import FeaturedEvents from "../components/FeaturedEvents";
import EventProcess from "../components/EventProcess";
import CTA from "../components/CTA-event";

function Events() {

    return (

        <>

            <Navbar />

            {/* Hero Section */}

            <section
                className="events-hero"
                style={{ backgroundImage: `url(${banner})` }}
            >

                <div className="events-overlay">

                    <div className="container text-center">

                        <h5>OUR EVENTS</h5>

                        <h1>
                            Celebrate Every
                            <br />
                            Special Moment
                        </h1>

                        <p>
                            Discover our beautifully planned weddings,
                            birthdays, baby showers, anniversaries and
                            custom celebrations crafted with elegance.
                        </p>

                    </div>

                </div>

            </section>

            {/* Event Categories */}

            <EventCategories />

            <FeaturedEvents />

            <EventProcess />

            <CTA

                title="Ready to Plan Your Dream Event?"

                subtitle="Whether it's a wedding, birthday, baby shower or corporate celebration, our team is ready to create unforgettable memories for you."

                button1="Book Now"

                button2="Contact Us"

            />

            <Footer />

        </>

    );

}

export default Events;
import "../assets/css/BookingHero.css";

import banner from "../assets/images/booking/booking-banner.png";

function BookingHero() {

    return (

        <section
            className="booking-hero"
            style={{ backgroundImage: `url(${banner})` }}
        >

            <div className="booking-overlay">

                <div className="container text-center">

                    <h5>BOOK YOUR EVENT</h5>

                    <h1>
                        Let's Create Your
                        <br />
                        Perfect Celebration
                    </h1>

                    <p>
                        Share your event details and our team will help you
                        plan a beautiful wedding, birthday, baby shower,
                        anniversary or custom celebration with elegance.
                    </p>

                </div>

            </div>

        </section>

    );

}

export default BookingHero;
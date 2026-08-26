import "../assets/css/EventCategories.css";

import wedding from "../assets/images/events/wedding.png";
import birthday from "../assets/images/events/birthday.png";
import babyshower from "../assets/images/events/babyshower.png";
import anniversary from "../assets/images/events/anniversary.png";
import corporate from "../assets/images/events/corporate.png";
import custom from "../assets/images/events/custom.png";

function Events() {

    const events = [

        {
            image: wedding,
            title: "Wedding",
            desc: "Elegant wedding planning and luxury decoration for your special day."
        },

        {
            image: birthday,
            title: "Birthday",
            desc: "Creative birthday celebrations with beautiful themes and decorations."
        },

        {
            image: babyshower,
            title: "Baby Shower",
            desc: "Celebrate your little one's arrival with elegant baby shower events."
        },

        {
            image: anniversary,
            title: "Anniversary",
            desc: "Romantic anniversary celebrations filled with unforgettable memories."
        },

        {
            image: corporate,
            title: "Corporate",
            desc: "Professional conferences, meetings and corporate event management."
        },

        {
            image: custom,
            title: "Custom Events",
            desc: "Personalized event planning tailored to your unique requirements."
        }

    ];

    return (

        <section className="event-category-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        OUR EVENT CATEGORIES
                    </h5>

                    <h2 className="category-heading">
                        Find the Perfect Event for Every Occasion
                    </h2>

                    <p className="category-subtitle">
                        We specialize in planning memorable celebrations with
                        elegant decoration, creative ideas and flawless execution.
                    </p>

                </div>

                <div className="row g-4">

                    {

                        events.map((event, index) => (

                            <div className="col-lg-4 col-md-6" key={index}>

                                <div className="event-card">

                                    <img
                                        src={event.image}
                                        alt={event.title}
                                    />

                                    <div className="event-content">

                                        <h4>{event.title}</h4>

                                        <p>{event.desc}</p>

                                        <button className="event-btn">
                                            View Details
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default Events;
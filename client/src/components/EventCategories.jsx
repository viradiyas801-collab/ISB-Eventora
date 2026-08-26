import "../assets/css/EventCategories.css";
import { Link } from "react-router-dom";

import wedding from "../assets/images/gallery/gallery1.png";
import birthday from "../assets/images/gallery/gallery2.png";
import babyshower from "../assets/images/gallery/gallery3.png";
import engagement from "../assets/images/gallery/gallery4.png";
import anniversary from "../assets/images/gallery/gallery5.png";
import custom from "../assets/images/gallery/gallery6.png"; 

function EventCategories() {

    const events = [

        {
            image: wedding,
            title: "Wedding",
            desc: "Elegant wedding planning and luxury decoration."
        },

        {
            image: birthday,
            title: "Birthday",
            desc: "Beautiful birthday celebrations filled with joy and elegance."
        },

        {
            image: babyshower,
            title: "Baby Shower",
            desc: "Beautiful baby shower themes and decorations."
        },

        {
            image: engagement,
            title: "Engagement",
            desc: "Romantic decor for your special engagement."
        },

        {
            image: anniversary,
            title: "Anniversary",
            desc: "Celebrate timeless love with elegant anniversary moments."
        },

        {
            image: custom,
            title: "Custom Events",
            desc: "Tailor-made celebrations designed just for you."
        }

    ];

    return (

        <section className="event-category-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        OUR EVENTS
                    </h5>

                    <h2 className="category-heading">
                        Explore Our Event Categories
                    </h2>

                    <p className="category-subtitle">

                        From intimate celebrations to grand occasions,
                        we create unforgettable experiences for every event.

                    </p>

                </div>

                <div className="row g-4">

                    {

                        events.map((item, index) => (

                            <div className="col-lg-4 col-md-6" key={index}>

                                <div className="event-card">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                    <div className="event-content">

                                        <h4>{item.title}</h4>

                                        <p>{item.desc}</p>

                                        <Link
                                            to={`/event/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                                            className="event-btn">
                                            Explore Event
                                        </Link>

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

export default EventCategories;
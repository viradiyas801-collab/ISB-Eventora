import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/EventDetails.css";

import gallery1 from "../assets/images/events/custom-event/gallery1.png";
import gallery2 from "../assets/images/events/custom-event/gallery2.png";
import gallery3 from "../assets/images/events/custom-event/gallery3.png";
import gallery4 from "../assets/images/events/custom-event/gallery4.png";
import gallery5 from "../assets/images/events/custom-event/gallery5.png";
import gallery6 from "../assets/images/events/custom-event/gallery6.png";

import mainImage from "../assets/images/events/custom-event/main-image.png";
import thumb1 from "../assets/images/events/custom-event/thumb1.png";
import thumb2 from "../assets/images/events/custom-event/thumb2.png";
import thumb3 from "../assets/images/events/custom-event/thumb3.png";
import thumb4 from "../assets/images/events/custom-event/thumb4.png";


function CustomEventDetails() {

    const [selectedImage, setSelectedImage] = useState(mainImage);


    return (

        <>

            {/* Event Details */}

            <section className="event-details">

                <div className="container">

                    <div className="event-wrapper">

                        {/* Left Side */}

                        <div className="event-gallery">

                            <div className="main-image">

                                <img
                                    src={selectedImage}
                                    alt="Custom Event"
                                />

                            </div>


                            <div className="thumbnail-gallery">

                                <img
                                    src={thumb1}
                                    alt=""
                                    onClick={() => setSelectedImage(thumb1)}
                                />

                                <img
                                    src={thumb2}
                                    alt=""
                                    onClick={() => setSelectedImage(thumb2)}
                                />

                                <img
                                    src={thumb3}
                                    alt=""
                                    onClick={() => setSelectedImage(thumb3)}
                                />

                                <img
                                    src={thumb4}
                                    alt=""
                                    onClick={() => setSelectedImage(thumb4)}
                                />

                            </div>

                        </div>


                        {/* Right Side */}

                        <div className="event-info">

                            <h1>
                                Custom Event Celebration
                            </h1>


                            <div className="rating">

                                ⭐⭐⭐⭐⭐

                                <span>
                                    4.9 (92 Reviews)
                                </span>

                            </div>


                            <div className="event-meta">

                                <p>
                                    <strong>
                                        Starting Price
                                    </strong>
                                    <br />
                                    ₹85,999
                                </p>


                                <p>
                                    <strong>
                                        Duration
                                    </strong>
                                    <br />
                                    3 - 5 Hours
                                </p>


                                <p>
                                    <strong>
                                        Location
                                    </strong>
                                    <br />
                                    Surat, Gujarat
                                </p>


                                <p>
                                    <strong>
                                        Guests
                                    </strong>
                                    <br />
                                    Up to 200 Guests
                                </p>

                            </div>


                            {/* Main Book Now */}

                            <Link
                                to="/booking?event=Custom%20Event"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* About Event */}

            <section className="about-event">

                <div className="container">

                    <div className="about-content">

                        <h2>
                            About This Event
                        </h2>

                        <p>
                            Every celebration is unique, and our custom event service
                            is designed to turn your ideas into a beautiful and
                            memorable experience. Whether you are planning a private
                            celebration, themed party, milestone event or a special
                            gathering, our experienced team carefully plans the
                            decoration, styling and overall setup according to your
                            preferences.
                        </p>

                    </div>

                </div>

            </section>


            {/* What's Included */}

            <section className="included-section">

                <div className="container">

                    <div className="section-title">

                        <h2>
                            What's Included
                        </h2>

                        <p>
                            Everything you need to create a memorable custom event celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Custom Theme</h4>
                        </div>

                        <div className="included-card">
                            <h4>Floral Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Entrance Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Lighting Setup</h4>
                        </div>

                        <div className="included-card">
                            <h4>Seating Arrangement</h4>
                        </div>

                        <div className="included-card">
                            <h4>Photo Booth</h4>
                        </div>

                        <div className="included-card">
                            <h4>Themed Decor</h4>
                        </div>

                        <div className="included-card">
                            <h4>Complete Styling</h4>
                        </div>

                    </div>

                </div>

            </section>


            {/* Choose Your Package */}

            <section className="package-section">

                <div className="container">

                    <div className="section-title">

                        <h2>
                            Choose Your Package
                        </h2>

                        <p>
                            Select the perfect package for your celebration.
                        </p>

                    </div>


                    <div className="package-grid">


                        {/* Silver */}

                        <div className="package-card">

                            <h3>
                                Silver
                            </h3>

                            <h4>
                                ₹85,999
                            </h4>


                            <ul>

                                <li>✔ Basic Custom Theme</li>
                                <li>✔ Stage Decoration</li>
                                <li>✔ Entrance Decoration</li>
                                <li>✔ Basic Lighting</li>
                                <li>✔ Guest Seating</li>

                            </ul>


                            <Link
                                to="/booking?event=Custom%20Event&package=Silver"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>


                        {/* Gold */}

                        <div className="package-card featured">

                            <span className="badge">
                                Most Popular
                            </span>


                            <h3>
                                Gold
                            </h3>

                            <h4>
                                ₹109,999
                            </h4>


                            <ul>

                                <li>✔ Premium Custom Theme</li>
                                <li>✔ Stage Decoration</li>
                                <li>✔ Floral Decoration</li>
                                <li>✔ LED Lighting</li>
                                <li>✔ Guest Seating</li>
                                <li>✔ Photo Booth</li>

                            </ul>


                            <Link
                                to="/booking?event=Custom%20Event&package=Gold"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>


                        {/* Premium */}

                        <div className="package-card">

                            <h3>
                                Premium
                            </h3>

                            <h4>
                                ₹129,999
                            </h4>


                            <ul>

                                <li>✔ Fully Customized Theme</li>
                                <li>✔ Luxury Stage Decoration</li>
                                <li>✔ Premium Floral Styling</li>
                                <li>✔ Advanced LED Lighting</li>
                                <li>✔ Premium Seating Setup</li>
                                <li>✔ Luxury Photo Booth</li>
                                <li>✔ Complete Event Styling</li>

                            </ul>


                            <Link
                                to="/booking?event=Custom%20Event&package=Premium"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* Gallery */}

            <section className="gallery-section">

                <div className="container">

                    <div className="section-title">

                        <h2>
                            Gallery
                        </h2>

                        <p>
                            Explore our premium custom event decoration moments.
                        </p>

                    </div>


                    <div className="gallery-grid">

                        <img
                            src={gallery1}
                            alt="Custom Event Gallery 1"
                        />

                        <img
                            src={gallery2}
                            alt="Custom Event Gallery 2"
                        />

                        <img
                            src={gallery3}
                            alt="Custom Event Gallery 3"
                        />

                        <img
                            src={gallery4}
                            alt="Custom Event Gallery 4"
                        />

                        <img
                            src={gallery5}
                            alt="Custom Event Gallery 5"
                        />

                        <img
                            src={gallery6}
                            alt="Custom Event Gallery 6"
                        />

                    </div>

                </div>

            </section>

        </>

    );

}


export default CustomEventDetails;
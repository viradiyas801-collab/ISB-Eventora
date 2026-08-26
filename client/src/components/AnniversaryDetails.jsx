import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/EventDetails.css";

import gallery1 from "../assets/images/events/anniversary/gallery1.png";
import gallery2 from "../assets/images/events/anniversary/gallery2.png";
import gallery3 from "../assets/images/events/anniversary/gallery3.png";
import gallery4 from "../assets/images/events/anniversary/gallery4.png";
import gallery5 from "../assets/images/events/anniversary/gallery5.png";
import gallery6 from "../assets/images/events/anniversary/gallery6.png";

import mainImage from "../assets/images/events/anniversary/main-image.png";
import thumb1 from "../assets/images/events/anniversary/thumb1.png";
import thumb2 from "../assets/images/events/anniversary/thumb2.png";
import thumb3 from "../assets/images/events/anniversary/thumb3.png";
import thumb4 from "../assets/images/events/anniversary/thumb4.png";

function AnniversaryDetails() {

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
                                    alt="Anniversary Event"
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
                                Anniversary Celebration
                            </h1>

                            <div className="rating">

                                ⭐⭐⭐⭐⭐

                                <span>
                                    4.9 (132 Reviews)
                                </span>

                            </div>


                            <div className="event-meta">

                                <p>
                                    <strong>Starting Price</strong>
                                    <br />
                                    ₹85,999
                                </p>

                                <p>
                                    <strong>Duration</strong>
                                    <br />
                                    6 - 8 Hours
                                </p>

                                <p>
                                    <strong>Location</strong>
                                    <br />
                                    Surat, Gujarat
                                </p>

                                <p>
                                    <strong>Guests</strong>
                                    <br />
                                    Up to 300 Guests
                                </p>

                            </div>


                            {/* Normal Booking */}

                            <Link
                                to="/booking?event=Anniversary"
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
                            Celebrate your special milestone with our luxury anniversary decoration services. From romantic stage décor and beautiful floral arrangements to elegant couple seating, grand entrances, cake table styling, and memorable photo booths, every detail is thoughtfully designed by our experienced team. We create sophisticated and unforgettable anniversary celebrations that beautifully reflect your journey together and leave a lasting impression on every guest.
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
                            Everything you need to create a memorable anniversary celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Romantic Stage Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Floral Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Couple Seating</h4>
                        </div>

                        <div className="included-card">
                            <h4>Welcome Entrance</h4>
                        </div>

                        <div className="included-card">
                            <h4>Cake Table Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>LED Lighting</h4>
                        </div>

                        <div className="included-card">
                            <h4>Memory Photo Gallery</h4>
                        </div>

                        <div className="included-card">
                            <h4>Photo Booth</h4>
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

                                <li>✔ Elegant Stage Decoration</li>
                                <li>✔ Ring Ceremony Setup</li>
                                <li>✔ Floral Decoration</li>
                                <li>✔ Couple Seating</li>
                                <li>✔ Welcome Entrance</li>
                                <li>✔ LED Lighting</li>
                                <li>✔ Basic Photo Booth</li>
                                <li>✔ Personalized Welcome Board</li>

                            </ul>


                            <Link
                                to="/booking?event=Anniversary&package=Silver"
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
                                ₹119,999
                            </h4>

                            <ul>

                                <li>✔ Premium Stage Decoration</li>
                                <li>✔ Luxury Floral Styling</li>
                                <li>✔ Elegant Couple Seating</li>
                                <li>✔ Grand Welcome Entrance</li>
                                <li>✔ LED Ambient Lighting</li>
                                <li>✔ Premium Photo Booth</li>
                                <li>✔ Personalized Initial Backdrop</li>
                                <li>✔ Dessert Table Styling</li>
                                <li>✔ Premium Walkway Decoration</li>

                            </ul>


                            <Link
                                to="/booking?event=Anniversary&package=Gold"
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
                                ₹149,999
                            </h4>

                            <ul>

                                <li>✔ Luxury Designer Stage</li>
                                <li>✔ Premium Floral Arrangements</li>
                                <li>✔ Royal Couple Lounge</li>
                                <li>✔ Luxury Welcome Entrance</li>
                                <li>✔ Premium LED Lighting</li>
                                <li>✔ Signature Photo Booth</li>
                                <li>✔ Personalized Couple Monogram</li>
                                <li>✔ Grand Walkway Decoration</li>
                                <li>✔ Dessert & Cake Display</li>
                                <li>✔ Luxury Venue Styling</li>
                                <li>✔ Complete Anniversary Decoration</li>

                            </ul>


                            <Link
                                to="/booking?event=Anniversary&package=Premium"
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
                            Explore our premium anniversary decoration moments.
                        </p>

                    </div>


                    <div className="gallery-grid">

                        <img
                            src={gallery1}
                            alt="Gallery 1"
                        />

                        <img
                            src={gallery2}
                            alt="Gallery 2"
                        />

                        <img
                            src={gallery3}
                            alt="Gallery 3"
                        />

                        <img
                            src={gallery4}
                            alt="Gallery 4"
                        />

                        <img
                            src={gallery5}
                            alt="Gallery 5"
                        />

                        <img
                            src={gallery6}
                            alt="Gallery 6"
                        />

                    </div>

                </div>

            </section>

        </>

    );

}

export default AnniversaryDetails;
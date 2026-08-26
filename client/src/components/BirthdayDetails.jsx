import { Link } from "react-router-dom";
import { useState } from "react";

import "../assets/css/EventDetails.css";

import gallery1 from "../assets/images/events/birthday/gallery1.png";
import gallery2 from "../assets/images/events/birthday/gallery2.png";
import gallery3 from "../assets/images/events/birthday/gallery3.png";
import gallery4 from "../assets/images/events/birthday/gallery4.png";
import gallery5 from "../assets/images/events/birthday/gallery5.png";
import gallery6 from "../assets/images/events/birthday/gallery6.png";

import mainImage from "../assets/images/events/birthday/main-image.png";
import thumb1 from "../assets/images/events/birthday/thumb1.png";
import thumb2 from "../assets/images/events/birthday/thumb2.png";
import thumb3 from "../assets/images/events/birthday/thumb3.png";
import thumb4 from "../assets/images/events/birthday/thumb4.png";

function BirthdayDetails() {

    const [selectedImage, setSelectedImage] = useState(mainImage);

    return (

        <>

            <section className="event-details">

                <div className="container">

                    <div className="event-wrapper">

                        {/* Left Side */}

                        <div className="event-gallery">

                            <div className="main-image">

                                <img
                                    src={selectedImage}
                                    alt="Birthday Event"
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
                                Birthday Celebration
                            </h1>

                            <div className="rating">
                                ⭐⭐⭐⭐⭐
                                <span>4.9 (128 Reviews)</span>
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
                                    4 - 6 Hours
                                </p>

                                <p>
                                    <strong>Location</strong>
                                    <br />
                                    Surat, Gujarat
                                </p>

                                <p>
                                    <strong>Guests</strong>
                                    <br />
                                    Up to 500 Guests
                                </p>

                            </div>


                            {/* Main Book Now */}

                            <Link
                                to="/booking?event=Birthday"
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
                            Celebrate your special day with our premium birthday decoration service,
                            designed to create unforgettable memories. From elegant balloon decorations
                            and themed setups to stunning cake tables and photo booths, every detail is
                            carefully crafted by our experienced team. We transform your vision
                            into a beautiful celebration filled with joy, style, and lasting memories.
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
                            Everything you need to create a memorable birthday celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Balloon Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Theme Setup</h4>
                        </div>

                        <div className="included-card">
                            <h4>Cake Table</h4>
                        </div>

                        <div className="included-card">
                            <h4>Entry Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Photo Booth</h4>
                        </div>

                        <div className="included-card">
                            <h4>LED Lighting</h4>
                        </div>

                        <div className="included-card">
                            <h4>Music System</h4>
                        </div>

                        <div className="included-card">
                            <h4>Welcome Board</h4>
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

                                <li>✔ Balloon Decoration</li>
                                <li>✔ Cake Table Setup</li>
                                <li>✔ Welcome Board</li>
                                <li>✔ Basic Lighting</li>

                            </ul>


                            <Link
                                to="/booking?event=Birthday&package=Silver"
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
                                ₹99,999
                            </h4>

                            <ul>

                                <li>✔ Premium Theme Setup</li>
                                <li>✔ Entry Decoration</li>
                                <li>✔ Cake Table</li>
                                <li>✔ LED Lighting</li>
                                <li>✔ Photo Booth</li>
                                <li>✔ Music System</li>

                            </ul>


                            <Link
                                to="/booking?event=Birthday&package=Gold"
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

                                <li>✔ Luxury Decoration</li>
                                <li>✔ Premium Balloon Setup</li>
                                <li>✔ Grand Entry</li>
                                <li>✔ Premium Photo Booth</li>
                                <li>✔ DJ & Music</li>
                                <li>✔ Unlimited Lighting</li>
                                <li>✔ Welcome Board</li>

                            </ul>


                            <Link
                                to="/booking?event=Birthday&package=Premium"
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
                            Explore our premium birthday decoration moments.
                        </p>

                    </div>


                    <div className="gallery-grid">

                        <img
                            src={gallery1}
                            alt="Birthday Gallery 1"
                        />

                        <img
                            src={gallery2}
                            alt="Birthday Gallery 2"
                        />

                        <img
                            src={gallery3}
                            alt="Birthday Gallery 3"
                        />

                        <img
                            src={gallery4}
                            alt="Birthday Gallery 4"
                        />

                        <img
                            src={gallery5}
                            alt="Birthday Gallery 5"
                        />

                        <img
                            src={gallery6}
                            alt="Birthday Gallery 6"
                        />

                    </div>

                </div>

            </section>

        </>

    );

}

export default BirthdayDetails;
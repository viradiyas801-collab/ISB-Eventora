import { Link } from "react-router-dom";

import { useState } from "react";
import "../assets/css/EventDetails.css";

import mainImage from "../assets/images/events/wedding/main-image.png";
import thumb1 from "../assets/images/events/wedding/thumb1.png";
import thumb2 from "../assets/images/events/wedding/thumb2.png";
import thumb3 from "../assets/images/events/wedding/thumb3.png";
import thumb4 from "../assets/images/events/wedding/thumb4.png";

import gallery1 from "../assets/images/events/wedding/gallery1.png";
import gallery2 from "../assets/images/events/wedding/gallery2.png";
import gallery3 from "../assets/images/events/wedding/gallery3.png";
import gallery4 from "../assets/images/events/wedding/gallery4.png";
import gallery5 from "../assets/images/events/wedding/gallery5.png";
import gallery6 from "../assets/images/events/wedding/gallery6.png";

function WeddingDetails() {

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
                                    alt="Wedding Event"
                                />

                            </div>

                            <div className="thumbnail-gallery">

                                <img
                                    src={thumb1}
                                    alt="Wedding decoration"
                                    onClick={() => setSelectedImage(thumb1)}
                                />

                                <img
                                    src={thumb2}
                                    alt="Wedding decoration"
                                    onClick={() => setSelectedImage(thumb2)}
                                />

                                <img
                                    src={thumb3}
                                    alt="Wedding decoration"
                                    onClick={() => setSelectedImage(thumb3)}
                                />

                                <img
                                    src={thumb4}
                                    alt="Wedding decoration"
                                    onClick={() => setSelectedImage(thumb4)}
                                />

                            </div>

                        </div>


                        {/* Right Side */}

                        <div className="event-info">

                            <h1>
                                Luxury Wedding Celebration
                            </h1>

                            <div className="rating">

                                ⭐⭐⭐⭐⭐

                                <span>
                                    4.9 (148 Reviews)
                                </span>

                            </div>


                            <div className="event-meta">

                                <p>
                                    <strong>Starting Price</strong>
                                    <br />
                                    ₹89,999
                                </p>

                                <p>
                                    <strong>Duration</strong>
                                    <br />
                                    8 - 12 Hours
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
                                to="/booking?event=Wedding"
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
                            Celebrate your dream wedding with our premium wedding decoration services. From elegant floral mandap setups and luxurious stage décor to breathtaking entrance designs and romantic lighting, every detail is carefully crafted to create unforgettable memories. Our experienced team transforms your special day into a timeless celebration filled with beauty, elegance, and perfection.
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
                            Everything you need to create a memorable wedding celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Stage Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Floral Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Mandap Setup</h4>
                        </div>

                        <div className="included-card">
                            <h4>Entrance Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Bride & Groom Seating</h4>
                        </div>

                        <div className="included-card">
                            <h4>LED Lighting</h4>
                        </div>

                        <div className="included-card">
                            <h4>DJ Setup</h4>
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
                                ₹89,999
                            </h4>

                            <ul>

                                <li>✔ Elegant Stage Decoration</li>
                                <li>✔ Basic Floral Decoration</li>
                                <li>✔ Beautiful Mandap Setup</li>
                                <li>✔ Welcome Entrance Decor</li>
                                <li>✔ Bride & Groom Sofa</li>
                                <li>✔ Standard LED Lighting</li>
                                <li>✔ 400 Guests Capacity</li>

                            </ul>


                            <Link
                                to="/booking?event=Wedding&package=Silver"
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
                                ₹124,999
                            </h4>

                            <ul>

                                <li>✔ Luxury Floral Stage</li>
                                <li>✔ Premium Mandap Decoration</li>
                                <li>✔ Grand Entrance Setup</li>
                                <li>✔ Bride & Groom Premium Seating</li>
                                <li>✔ Designer LED Lighting</li>
                                <li>✔ DJ Setup</li>
                                <li>✔ Photo Booth</li>
                                <li>✔ 600 Guests Capacity</li>

                            </ul>


                            <Link
                                to="/booking?event=Wedding&package=Gold"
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
                                ₹159,999
                            </h4>

                            <ul>

                                <li>✔ Royal Wedding Stage</li>
                                <li>✔ Luxury Floral Mandap</li>
                                <li>✔ Grand Entrance Arch</li>
                                <li>✔ Premium Bride & Groom Seating</li>
                                <li>✔ Premium LED Lighting</li>
                                <li>✔ Professional DJ & Sound</li>
                                <li>✔ Luxury Photo Booth</li>
                                <li>✔ Complete Venue Decoration</li>
                                <li>✔ Unlimited Guests</li>

                            </ul>


                            <Link
                                to="/booking?event=Wedding&package=Premium"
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
                            Explore our premium wedding decoration moments.
                        </p>

                    </div>


                    <div className="gallery-grid">

                        <img
                            src={gallery1}
                            alt="Wedding Gallery 1"
                        />

                        <img
                            src={gallery2}
                            alt="Wedding Gallery 2"
                        />

                        <img
                            src={gallery3}
                            alt="Wedding Gallery 3"
                        />

                        <img
                            src={gallery4}
                            alt="Wedding Gallery 4"
                        />

                        <img
                            src={gallery5}
                            alt="Wedding Gallery 5"
                        />

                        <img
                            src={gallery6}
                            alt="Wedding Gallery 6"
                        />

                    </div>

                </div>

            </section>

        </>

    );

}

export default WeddingDetails;
import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/css/EventDetails.css";

import gallery1 from "../assets/images/events/baby-shower/gallery1.png";
import gallery2 from "../assets/images/events/baby-shower/gallery2.png";
import gallery3 from "../assets/images/events/baby-shower/gallery3.png";
import gallery4 from "../assets/images/events/baby-shower/gallery4.png";
import gallery5 from "../assets/images/events/baby-shower/gallery5.png";
import gallery6 from "../assets/images/events/baby-shower/gallery6.png";

import mainImage from "../assets/images/events/baby-shower/main-image.png";
import thumb1 from "../assets/images/events/baby-shower/thumb1.png";
import thumb2 from "../assets/images/events/baby-shower/thumb2.png";
import thumb3 from "../assets/images/events/baby-shower/thumb3.png";
import thumb4 from "../assets/images/events/baby-shower/thumb4.png";

function BabyShowerDetails() {

    const [selectedImage, setSelectedImage] = useState(mainImage);

    return (

        <>

            {/* ========================================
                EVENT DETAILS
            ======================================== */}

            <section className="event-details">

                <div className="container">

                    <div className="event-wrapper">

                        {/* Left Side */}

                        <div className="event-gallery">

                            <div className="main-image">

                                <img
                                    src={selectedImage}
                                    alt="Baby Shower Event"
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
                                Baby Shower Celebration
                            </h1>


                            <div className="rating">

                                ⭐⭐⭐⭐⭐

                                <span>
                                    4.9 (128 Reviews)
                                </span>

                            </div>


                            <div className="event-meta">

                                <p>

                                    <strong>
                                        Starting Price
                                    </strong>

                                    <br />

                                    ₹89,999

                                </p>


                                <p>

                                    <strong>
                                        Duration
                                    </strong>

                                    <br />

                                    4 - 6 Hours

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
                                to="/booking?event=Baby%20Shower"
                                className="book-btn"
                            >Book Now</Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* ========================================
                ABOUT EVENT
            ======================================== */}

            <section className="about-event">

                <div className="container">

                    <div className="about-content">

                        <h2>
                            About This Event
                        </h2>

                        <p>
                            Celebrate the joy of welcoming your little one with our premium baby shower decoration services. From elegant themed backdrops and beautiful balloon styling to stunning cake tables, cozy mom-to-be seating, and memorable photo booths, every detail is thoughtfully designed by our experienced team. We create warm, stylish, and unforgettable celebrations that your family and guests will cherish for years to come.
                        </p>

                    </div>

                </div>

            </section>


            {/* ========================================
                WHAT'S INCLUDED
            ======================================== */}

            <section className="included-section">

                <div className="container">

                    <div className="section-title">

                        <h2>
                            What's Included
                        </h2>

                        <p>
                            Everything you need to create a memorable baby shower celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Balloon Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Welcome Board</h4>
                        </div>

                        <div className="included-card">
                            <h4>Cake Table Setup</h4>
                        </div>

                        <div className="included-card">
                            <h4>Backdrop Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Mom-to-Be Chair</h4>
                        </div>

                        <div className="included-card">
                            <h4>LED Lighting</h4>
                        </div>

                        <div className="included-card">
                            <h4>Photo Booth</h4>
                        </div>

                        <div className="included-card">
                            <h4>Gift Table Setup</h4>
                        </div>

                    </div>

                </div>

            </section>


            {/* ========================================
                CHOOSE YOUR PACKAGE
            ======================================== */}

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


                        {/* ========================================
                            SILVER PACKAGE
                        ======================================== */}

                        <div className="package-card">

                            <h3>
                                Silver
                            </h3>

                            <h4>
                                ₹89,999
                            </h4>


                            <ul>

                                <li>
                                    ✔ Elegant Balloon Decoration
                                </li>

                                <li>
                                    ✔ Cake Table Setup
                                </li>

                                <li>
                                    ✔ Mom-to-Be Chair
                                </li>

                                <li>
                                    ✔ LED Fairy Lights
                                </li>

                                <li>
                                    ✔ Basic Photo Booth
                                </li>

                                <li>
                                    ✔ Floral Decoration
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Baby%20Shower&package=Silver"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>


                        {/* ========================================
                            GOLD PACKAGE
                        ======================================== */}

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

                                <li>
                                    ✔ Luxury Balloon Styling
                                </li>

                                <li>
                                    ✔ Premium Theme Backdrop
                                </li>

                                <li>
                                    ✔ Designer Mom-to-Be Seating
                                </li>

                                <li>
                                    ✔ Cake Table Decoration
                                </li>

                                <li>
                                    ✔ Welcome Entrance
                                </li>

                                <li>
                                    ✔ Premium Photo Booth
                                </li>

                                <li>
                                    ✔ LED Lighting
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Baby%20Shower&package=Gold"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>


                        {/* ========================================
                            PREMIUM PACKAGE
                        ======================================== */}

                        <div className="package-card">

                            <h3>
                                Premium
                            </h3>

                            <h4>
                                ₹129,999
                            </h4>


                            <ul>

                                <li>
                                    ✔ Luxury Baby Shower Setup
                                </li>

                                <li>
                                    ✔ Premium Photo Booth
                                </li>

                                <li>
                                    ✔ Premium Mom-to-Be Lounge
                                </li>

                                <li>
                                    ✔ Designer Cake Table
                                </li>

                                <li>
                                    ✔ Luxury Welcome Entrance
                                </li>

                                <li>
                                    ✔ Gift Table Styling
                                </li>

                                <li>
                                    ✔ Professional Lighting
                                </li>

                                <li>
                                    ✔ Complete Venue Decoration
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Baby%20Shower&package=Premium"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* ========================================
                GALLERY
            ======================================== */}

            <section className="gallery-section">

                <div className="container">

                    <div className="section-title">

                        <h2>
                            Gallery
                        </h2>

                        <p>
                            Explore our premium baby shower decoration moments.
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

export default BabyShowerDetails;
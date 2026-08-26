import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/css/EventDetails.css";

import gallery1 from "../assets/images/events/engagement/gallery1.png";
import gallery2 from "../assets/images/events/engagement/gallery2.png";
import gallery3 from "../assets/images/events/engagement/gallery3.png";
import gallery4 from "../assets/images/events/engagement/gallery4.png";
import gallery5 from "../assets/images/events/engagement/gallery5.png";
import gallery6 from "../assets/images/events/engagement/gallery6.png";

import mainImage from "../assets/images/events/engagement/main-image.png";
import thumb1 from "../assets/images/events/engagement/thumb1.png";
import thumb2 from "../assets/images/events/engagement/thumb2.png";
import thumb3 from "../assets/images/events/engagement/thumb3.png";
import thumb4 from "../assets/images/events/engagement/thumb4.png";


function EngagementDetails() {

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
                                    alt="Engagement Event"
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
                                Engagement Celebration
                            </h1>


                            <div className="rating">

                                ⭐⭐⭐⭐⭐

                                <span>
                                    4.9 (114 Reviews)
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

                                    6 - 8 Hours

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

                                    Up to 300 Guests

                                </p>

                            </div>


                            {/* Main Book Now */}

                            <Link
                                to="/booking?event=Engagement"
                                className="book-btn"
                            >
                                Book Now
                            </Link>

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
                            Celebrate the beginning of your forever with our luxury engagement decoration services. From elegant ring ceremony stages and romantic floral décor to stunning couple seating, grand entrances, and stylish photo booths, every detail is thoughtfully designed by our experienced team. We create sophisticated and unforgettable engagement celebrations that perfectly reflect your love story and leave a lasting impression on every guest.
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
                            Everything you need to create a memorable engagement celebration.
                        </p>

                    </div>


                    <div className="included-grid">

                        <div className="included-card">
                            <h4>Stage Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Ring Ceremony Setup</h4>
                        </div>

                        <div className="included-card">
                            <h4>Floral Decoration</h4>
                        </div>

                        <div className="included-card">
                            <h4>Welcome Entrance</h4>
                        </div>

                        <div className="included-card">
                            <h4>Couple Seating</h4>
                        </div>

                        <div className="included-card">
                            <h4>LED Lighting</h4>
                        </div>

                        <div className="included-card">
                            <h4>Photo Booth</h4>
                        </div>

                        <div className="included-card">
                            <h4>Name Initial Decor</h4>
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
                                ₹85,999
                            </h4>


                            <ul>

                                <li>
                                    ✔ Elegant Stage Decoration
                                </li>

                                <li>
                                    ✔ Ring Ceremony Setup
                                </li>

                                <li>
                                    ✔ Floral Decoration
                                </li>

                                <li>
                                    ✔ Couple Seating
                                </li>

                                <li>
                                    ✔ Welcome Entrance
                                </li>

                                <li>
                                    ✔ LED Lighting
                                </li>

                                <li>
                                    ✔ Basic Photo Booth
                                </li>

                                <li>
                                    ✔ Personalized Welcome Board
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Engagement&package=Silver"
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
                                ₹119,999
                            </h4>


                            <ul>

                                <li>
                                    ✔ Premium Stage Decoration
                                </li>

                                <li>
                                    ✔ Luxury Ring Ceremony Setup
                                </li>

                                <li>
                                    ✔ Designer Floral Styling
                                </li>

                                <li>
                                    ✔ Elegant Couple Seating
                                </li>

                                <li>
                                    ✔ Grand Welcome Entrance
                                </li>

                                <li>
                                    ✔ LED Ambient Lighting
                                </li>

                                <li>
                                    ✔ Premium Photo Booth
                                </li>

                                <li>
                                    ✔ Personalized Initial Backdrop
                                </li>

                                <li>
                                    ✔ Dessert Table Styling
                                </li>

                                <li>
                                    ✔ Premium Walkway Decoration
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Engagement&package=Gold"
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
                                ₹149,999
                            </h4>


                            <ul>

                                <li>
                                    ✔ Luxury Designer Stage
                                </li>

                                <li>
                                    ✔ Grand Ring Ceremony Setup
                                </li>

                                <li>
                                    ✔ Premium Floral Arrangements
                                </li>

                                <li>
                                    ✔ Royal Couple Lounge
                                </li>

                                <li>
                                    ✔ Luxury Welcome Entrance
                                </li>

                                <li>
                                    ✔ Premium LED Lighting
                                </li>

                                <li>
                                    ✔ Signature Photo Booth
                                </li>

                                <li>
                                    ✔ Personalized Couple Monogram
                                </li>

                                <li>
                                    ✔ Grand Walkway Decoration
                                </li>

                                <li>
                                    ✔ Dessert & Cake Display
                                </li>

                                <li>
                                    ✔ Luxury Venue Styling
                                </li>

                                <li>
                                    ✔ Complete Engagement Decoration
                                </li>

                            </ul>


                            <Link
                                to="/booking?event=Engagement&package=Premium"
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
                            Explore our premium engagement decoration moments.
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


export default EngagementDetails;
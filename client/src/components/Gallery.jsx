import { Link } from "react-router-dom";

import "../assets/css/Gallery.css";

import gallery1 from "../assets/images/gallery/gallery1.png";
import gallery2 from "../assets/images/gallery/gallery2.png";
import gallery3 from "../assets/images/gallery/gallery3.png";
import gallery4 from "../assets/images/gallery/gallery4.png";
import gallery5 from "../assets/images/gallery/gallery5.png";
import gallery6 from "../assets/images/gallery/gallery6.png";

function Gallery() {
    return (
        <section className="gallery-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        OUR GALLERY
                    </h5>

                    <h2 className="gallery-heading">
                        Our Recent Events
                    </h2>

                    <p className="gallery-subtitle">
                        Explore our beautiful celebrations, elegant decorations,
                        and unforgettable moments created by ISB Eventora.
                    </p>

                </div>

                <div className="row g-4">

                    {/* Wedding */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery1} alt="Wedding Event" />

                            <div className="gallery-content">
                                <h4>Wedding Decoration</h4>

                                <p>
                                    Elegant luxury wedding setup with premium floral decoration.
                                </p>

                                <Link to="/event/wedding" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Birthday */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery2} alt="Birthday Event" />

                            <div className="gallery-content">
                                <h4>Birthday Celebration</h4>

                                <p>
                                    Creative birthday themes designed for unforgettable moments.
                                </p>

                                <Link to="/event/birthday" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Baby Shower */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery3} alt="Baby Shower" />

                            <div className="gallery-content">
                                <h4>Baby Shower</h4>

                                <p>
                                    Beautiful baby shower decorations with elegant styling.
                                </p>

                                <Link to="/event/baby-shower" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Engagement */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery4} alt="Engagement Event" />

                            <div className="gallery-content">
                                <h4>Engagement Ceremony</h4>

                                <p>
                                    Romantic engagement decor with premium floral arrangements.
                                </p>

                                <Link to="/event/engagement" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Anniversary */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery5} alt="Anniversary Event" />

                            <div className="gallery-content">
                                <h4>Anniversary Celebration</h4>

                                <p>
                                    Elegant anniversary decoration for memorable celebrations.
                                </p>

                                <Link to="event/anniversary" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Custom */}
                    <div className="col-lg-4 col-md-6">
                        <div className="gallery-card">

                            <img src={gallery6} alt="Custom Event" />

                            <div className="gallery-content">
                                <h4>Custom Events</h4>

                                <p>
                                    Personalized event decoration crafted for every special occasion.
                                </p>

                                <Link to="/event/custom-events" className="gallery-btn">
                                    Explore Event →
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Gallery;
import "../assets/css/WhyChooseUs.css";

function WhyChooseUs() {
    return (

        <section className="why-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        WHY CHOOSE US
                    </h5>

                    <h2 className="why-heading">
                        Why Clients Trust ISB Eventora
                    </h2>

                    <p className="why-subtitle">
                        We combine creativity, experience, and attention to detail
                        to deliver memorable events that exceed expectations.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-lg-3 col-md-6">

                        <div className="why-card">

                            <i className="bi bi-stars"></i>

                            <h4>Creative Ideas</h4>

                            <p>
                                Unique event concepts designed to match your
                                style and vision.
                            </p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="why-card">

                            <i className="bi bi-award"></i>

                            <h4>Professional Team</h4>

                            <p>
                                Experienced planners dedicated to making every
                                event successful.
                            </p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="why-card">

                            <i className="bi bi-gem"></i>

                            <h4>Premium Quality</h4>

                            <p>
                                Elegant decoration with high-quality materials
                                and modern themes.
                            </p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="why-card">

                            <i className="bi bi-heart-fill"></i>

                            <h4>Customer First</h4>

                            <p>
                                Personalized service focused on creating
                                unforgettable memories.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default WhyChooseUs;
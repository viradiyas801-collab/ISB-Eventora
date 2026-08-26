import "../assets/css/Achievements.css";

function Achievements() {

    return (

        <section className="achievement-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        OUR ACHIEVEMENTS
                    </h5>

                    <h2 className="achievement-heading">
                        Trusted by Hundreds of Happy Clients
                    </h2>

                    <p className="achievement-subtitle">
                        Every event reflects our passion, dedication and commitment
                        to delivering unforgettable celebrations.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-lg-3 col-md-6">

                        <div className="achievement-card">

                            <h2>150+</h2>

                            <p>Successful Events</p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="achievement-card">

                            <h2>98%</h2>

                            <p>Happy Clients</p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="achievement-card">

                            <h2>8+</h2>

                            <p>Professional Team</p>

                        </div>

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <div className="achievement-card">

                            <h2>5+</h2>

                            <p>Years Experience</p>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Achievements;
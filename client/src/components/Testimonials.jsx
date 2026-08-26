import "../assets/css/Testimonials.css";

import person1 from "../assets/images/testimonials/person1.png";
import person2 from "../assets/images/testimonials/person2.png";
import person3 from "../assets/images/testimonials/person3.png";

function Testimonials() {

    return (

        <section className="testimonials-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        TESTIMONIALS
                    </h5>

                    <h2 className="testimonials-heading">
                        What Our Clients Say
                    </h2>

                    <p className="testimonials-subtitle">
                        Discover why our clients trust ISB Eventora to make
                        every celebration unforgettable.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-lg-4 col-md-6">

                        <div className="testimonial-card">

                            <img src={person1} alt="Client" />

                            <div className="stars">
                                ★★★★★
                            </div>

                            <p>
                                "ISB Eventora turned our wedding into a dream
                                celebration. Every detail was beautifully
                                planned and executed."
                            </p>

                            <h4>Sarah Johnson</h4>

                            <span>Bride</span>

                        </div>

                    </div>

                    <div className="col-lg-4 col-md-6">

                        <div className="testimonial-card">

                            <img src={person2} alt="Client" />

                            <div className="stars">
                                ★★★★★
                            </div>

                            <p>
                                "Amazing birthday decorations and professional
                                management. Everything exceeded our
                                expectations."
                            </p>

                            <h4>Michael Carter</h4>

                            <span>Birthday Client</span>

                        </div>

                    </div>

                    <div className="col-lg-4 col-md-6">

                        <div className="testimonial-card">

                            <img src={person3} alt="Client" />

                            <div className="stars">
                                ★★★★★
                            </div>

                            <p>
                                "The baby shower setup was elegant and perfectly
                                organized. Highly recommended for every special
                                occasion."
                            </p>

                            <h4>Emily Davis</h4>

                            <span>Baby Shower Client</span>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Testimonials;
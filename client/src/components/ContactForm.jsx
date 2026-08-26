import { useState } from "react";
import "../assets/css/ContactForm.css";

function ContactForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");


        try {

            const response = await fetch(
                "http://localhost:5000/api/messages",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)
                }
            );


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error || "Message sending failed"
                );

            }


            setSuccess("Your message has been sent successfully!");


            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });


        } catch (error) {

            console.log("Message error:", error);

            setError(
                "Unable to send your message. Please try again."
            );

        }


        setLoading(false);

    };


    return (

        <section className="contact-form-section">

            <div className="container">

                <div className="row g-5 align-items-center">

                    <div className="col-lg-6">

                        <div className="contact-form-box">

                            <span className="contact-tag">
                                SEND MESSAGE
                            </span>

                            <h2>
                                We'd Love To Hear From You
                            </h2>

                            <p>
                                Fill out the form below and our team will get back to you shortly.
                            </p>


                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-4">

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="form-control"
                                            placeholder="Full Name"
                                            required
                                        />

                                    </div>


                                    <div className="col-md-6 mb-4">

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="form-control"
                                            placeholder="Email Address"
                                            required
                                        />

                                    </div>

                                </div>


                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="form-control mb-4"
                                    placeholder="Subject"
                                    required
                                />


                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="form-control mb-4"
                                    rows="6"
                                    placeholder="Write Your Message"
                                    required
                                ></textarea>


                                {success && (
                                    <p
                                        style={{
                                            color: "#16a34a",
                                            fontWeight: "600",
                                            marginBottom: "20px"
                                        }}
                                    >
                                        {success}
                                    </p>
                                )}


                                {error && (
                                    <p
                                        style={{
                                            color: "#ef4444",
                                            fontWeight: "600",
                                            marginBottom: "20px"
                                        }}
                                    >
                                        {error}
                                    </p>
                                )}


                                <button
                                    type="submit"
                                    className="contact-send-btn"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Sending..."
                                        : "Send Message"
                                    }

                                </button>

                            </form>

                        </div>

                    </div>


                    <div className="col-lg-6">

                        <div className="map-box">

                            <iframe
                                title="map"
                                src="https://www.google.com/maps?q=Surat,Gujarat&output=embed"
                                loading="lazy"
                            ></iframe>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default ContactForm;
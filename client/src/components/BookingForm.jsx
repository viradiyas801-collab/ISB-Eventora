import { useEffect, useState } from "react";
import "../assets/css/BookingForm.css";

function BookingForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        package: "",
        price: "",
        eventDate: "",
        guests: "",
        venue: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");


    // ========================================
    // EVENT PACKAGES & PRICES
    // ========================================

    const eventPackages = {

        Wedding: {
            Silver: 89999,
            Gold: 124999,
            Premium: 159999
        },

        Birthday: {
            Silver: 85999,
            Gold: 99999,
            Premium: 129999
        },

        "Baby Shower": {
            Silver: 89999,
            Gold: 109999,
            Premium: 129999
        },

        Engagement: {
            Silver: 85999,
            Gold: 119999,
            Premium: 149999
        },

        Anniversary: {
            Silver: 85999,
            Gold: 119999,
            Premium: 149999
        },

        "Custom Event": {
            Silver: 85999,
            Gold: 109999,
            Premium: 129999
        }

    };


    // ========================================
    // GET EVENT & PACKAGE FROM URL
    // ========================================

    useEffect(() => {

        const params = new URLSearchParams(window.location.search);

        const event = params.get("event");
        const selectedPackage = params.get("package");

        if (event && eventPackages[event]) {

            let selectedPrice = "";

            if (
                selectedPackage &&
                eventPackages[event][selectedPackage]
            ) {

                selectedPrice =
                    eventPackages[event][selectedPackage];

            }

            setFormData((prevData) => ({
                ...prevData,
                eventType: event,
                package: selectedPackage || "",
                price: selectedPrice
            }));

        }

    }, []);


    // ========================================
    // HANDLE INPUT CHANGES
    // ========================================

    const handleChange = (e) => {

        const { name, value } = e.target;


        // Event changed
        if (name === "eventType") {

            setFormData({
                ...formData,
                eventType: value,
                package: "",
                price: ""
            });

            setSuccess("");
            setError("");

            return;
        }


        // Package changed
        if (name === "package") {

            const selectedPrice =
                eventPackages[formData.eventType]?.[value] || "";

            setFormData({
                ...formData,
                package: value,
                price: selectedPrice
            });

            setSuccess("");
            setError("");

            return;
        }


        // Other fields
        setFormData({
            ...formData,
            [name]: value
        });

        setSuccess("");
        setError("");

    };


    // ========================================
    // FORMAT PRICE
    // ========================================

    const formatPrice = (price) => {

        if (!price) {
            return "";
        }

        return new Intl.NumberFormat("en-IN").format(price);

    };


    // ========================================
    // SUBMIT BOOKING
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");


        // Check Event
        if (!formData.eventType) {

            setError("Please select an event.");

            setLoading(false);

            return;

        }


        // Check Package
        if (!formData.package) {

            setError("Please select a package.");

            setLoading(false);

            return;

        }


        // Check Price
        if (!formData.price) {

            setError("Please select a valid package.");

            setLoading(false);

            return;

        }


        try {

            const response = await fetch(
                "http://localhost:5000/api/bookings",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)
                }
            );


            const data = await response.json();


            if (response.ok) {

                setSuccess(
                    "Your booking request has been submitted successfully!"
                );


                // Clear form
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    eventType: "",
                    package: "",
                    price: "",
                    eventDate: "",
                    guests: "",
                    venue: "",
                    message: ""
                });

            } else {

                setError(
                    data.message || "Something went wrong."
                );

            }

        } catch (error) {

            console.log("Booking error:", error);

            setError(
                "Unable to connect to the server. Please try again."
            );

        }


        setLoading(false);

    };


    return (

        <section className="booking-form-section">

            <div className="container">

                <div className="text-center mb-5">

                    <h5 className="section-title">
                        BOOK YOUR EVENT
                    </h5>

                    <h2 className="booking-heading">
                        Let's Start Planning Your Celebration
                    </h2>

                    <p className="booking-subtitle">
                        Fill out the form below and our team will contact you shortly to discuss your event.
                    </p>

                </div>


                <form
                    className="booking-form"
                    onSubmit={handleSubmit}
                >

                    <div className="row">


                        {/* ========================================
                            FULL NAME
                        ======================================== */}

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


                        {/* ========================================
                            EMAIL
                        ======================================== */}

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


                        {/* ========================================
                            PHONE
                        ======================================== */}

                        <div className="col-md-6 mb-4">

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Phone Number"
                                required
                            />

                        </div>


                        {/* ========================================
                            EVENT TYPE
                        ======================================== */}

                        <div className="col-md-6 mb-4">

                            <select
                                name="eventType"
                                value={formData.eventType}
                                onChange={handleChange}
                                className="form-select"
                                required
                            >

                                <option value="">
                                    Select Event Type
                                </option>

                                <option value="Wedding">
                                    Wedding
                                </option>

                                <option value="Birthday">
                                    Birthday
                                </option>

                                <option value="Baby Shower">
                                    Baby Shower
                                </option>

                                <option value="Engagement">
                                    Engagement
                                </option>

                                <option value="Anniversary">
                                    Anniversary
                                </option>

                                <option value="Custom Event">
                                    Custom Event
                                </option>

                            </select>

                        </div>


                        {/* ========================================
                            PACKAGE
                        ======================================== */}

                        {formData.eventType && (

                            <div className="col-md-6 mb-4">

                                <select
                                    name="package"
                                    value={formData.package}
                                    onChange={handleChange}
                                    className="form-select"
                                    required
                                >

                                    <option value="">
                                        Select Package
                                    </option>

                                    {Object.keys(
                                        eventPackages[formData.eventType] || {}
                                    ).map((packageName) => (

                                        <option
                                            key={packageName}
                                            value={packageName}
                                        >
                                            {packageName} Package
                                        </option>

                                    ))}

                                </select>

                            </div>

                        )}


                        {/* ========================================
                            PRICE
                        ======================================== */}

                        {formData.package && formData.price && (

                            <div className="col-md-6 mb-4">

                                <div
                                    className="form-control"
                                    style={{
                                        backgroundColor: "#f8fafc",
                                        fontWeight: "700",
                                        color: "#D4AF37"
                                    }}
                                >
                                    ₹{formatPrice(formData.price)}
                                </div>

                            </div>

                        )}


                        {/* ========================================
                            EVENT DATE
                        ======================================== */}

                        <div className="col-md-6 mb-4">

                            <input
                                type="date"
                                name="eventDate"
                                value={formData.eventDate}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />

                        </div>


                        {/* ========================================
                            NUMBER OF GUESTS
                        ======================================== */}

                        <div className="col-md-6 mb-4">

                            <input
                                type="number"
                                name="guests"
                                value={formData.guests}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Number of Guests"
                                min="1"
                                required
                            />

                        </div>


                        {/* ========================================
                            VENUE
                        ======================================== */}

                        <div className="col-12 mb-4">

                            <input
                                type="text"
                                name="venue"
                                value={formData.venue}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Event Venue"
                                required
                            />

                        </div>


                        {/* ========================================
                            MESSAGE
                        ======================================== */}

                        <div className="col-12 mb-4">

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                className="form-control"
                                placeholder="Tell us about your event..."
                            ></textarea>

                        </div>


                        {/* ========================================
                            SUCCESS MESSAGE
                        ======================================== */}

                        {success && (

                            <div className="col-12 text-center mb-4">

                                <p
                                    style={{
                                        color: "#16a34a",
                                        fontWeight: "600"
                                    }}
                                >
                                    {success}
                                </p>

                            </div>

                        )}


                        {/* ========================================
                            ERROR MESSAGE
                        ======================================== */}

                        {error && (

                            <div className="col-12 text-center mb-4">

                                <p
                                    style={{
                                        color: "#dc2626",
                                        fontWeight: "600"
                                    }}
                                >
                                    {error}
                                </p>

                            </div>

                        )}


                        {/* ========================================
                            SUBMIT BUTTON
                        ======================================== */}

                        <div className="text-center">

                            <button
                                type="submit"
                                className="btn booking-btn"
                                disabled={loading}
                            >

                                {loading
                                    ? "Submitting..."
                                    : "Submit Booking Request"
                                }

                            </button>

                        </div>


                    </div>

                </form>

            </div>

        </section>

    );

}

export default BookingForm;

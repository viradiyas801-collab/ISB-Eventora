import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import "../../assets/css/admin/AdminBookings.css";

function AdminBookings() {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedBooking, setSelectedBooking] = useState(null);


    // ========================================
    // FETCH BOOKINGS
    // ========================================

    const fetchBookings = () => {

        fetch("http://localhost:5000/api/bookings")
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch bookings");
                }

                return response.json();

            })
            .then((data) => {

                setBookings(data);
                setLoading(false);

            })
            .catch((error) => {

                console.log("Booking fetch error:", error);

                setError("Unable to load bookings.");

                setLoading(false);

            });

    };


    useEffect(() => {

        fetchBookings();

    }, []);


    // ========================================
    // UPDATE BOOKING STATUS
    // ========================================

    const updateBookingStatus = async (bookingId, status) => {

        try {

            const response = await fetch(
                `http://localhost:5000/api/bookings/${bookingId}/status`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        status: status
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message || "Failed to update status"
                );

            }


            // Update table immediately
            setBookings((previousBookings) =>

                previousBookings.map((booking) =>

                    booking._id === bookingId
                        ? data.booking
                        : booking

                )

            );


            // Update modal also
            setSelectedBooking(data.booking);


        } catch (error) {

            console.log("Status update error:", error);

            alert("Unable to update booking status.");

        }

    };


    // ========================================
    // VIEW BOOKING
    // ========================================

    const handleViewBooking = (booking) => {

        setSelectedBooking(booking);

    };


    // ========================================
    // CLOSE MODAL
    // ========================================

    const handleCloseModal = () => {

        setSelectedBooking(null);

    };


    return (

        <AdminLayout
            title="Bookings"
            subtitle="Manage all event booking requests."
        >

            <div className="bookings-box">

                <div className="bookings-header">

                    <h2>All Bookings</h2>

                    <span>
                        {bookings.length} Bookings
                    </span>

                </div>


                {/* Loading */}

                {loading && (

                    <p
                        style={{
                            color: "#64748B",
                            fontSize: "17px",
                            padding: "30px 0"
                        }}
                    >
                        Loading bookings...
                    </p>

                )}


                {/* Error */}

                {error && (

                    <p
                        style={{
                            color: "#ef4444",
                            fontSize: "17px",
                            padding: "30px 0"
                        }}
                    >
                        {error}
                    </p>

                )}


                {/* TABLE */}

                {!loading && !error && (

                    <div className="bookings-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>Customer</th>
                                    <th>Event</th>
                                    <th>Date</th>
                                    <th>Guests</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {bookings.length > 0 ? (

                                    bookings.map((booking) => (

                                        <tr key={booking._id}>

                                            <td>
                                                {booking.name}
                                            </td>

                                            <td>
                                                {booking.eventType}
                                            </td>

                                            <td>
                                                {booking.eventDate}
                                            </td>

                                            <td>
                                                {booking.guests}
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        booking.status === "Confirmed"
                                                            ? "booking-confirmed"
                                                            : booking.status === "Rejected"
                                                                ? "booking-rejected"
                                                                : "booking-pending"
                                                    }
                                                >
                                                    {booking.status}
                                                </span>

                                            </td>


                                            <td>

                                                <button
                                                    className="view-booking-btn"
                                                    onClick={() =>
                                                        handleViewBooking(booking)
                                                    }
                                                >
                                                    View
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                                color: "#64748B"
                                            }}
                                        >
                                            No bookings found.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* ========================================
                BOOKING MODAL
            ======================================== */}

            {selectedBooking && (

                <div
                    className="booking-modal-overlay"
                    onClick={handleCloseModal}
                >

                    <div
                        className="booking-modal"
                        onClick={(e) => e.stopPropagation()}
                    >


                        {/* HEADER */}

                        <div className="booking-modal-header">

                            <div>

                                <h2>
                                    Booking Details
                                </h2>

                                <p>
                                    Event booking request
                                </p>

                            </div>


                            <button
                                className="booking-modal-close"
                                onClick={handleCloseModal}
                            >
                                ×
                            </button>

                        </div>


                        {/* BODY */}

                        <div className="booking-modal-body">

                            <div className="booking-detail-grid">


                                <div className="booking-detail">

                                    <span>
                                        Customer
                                    </span>

                                    <strong>
                                        {selectedBooking.name}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Email
                                    </span>

                                    <strong>
                                        {selectedBooking.email}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Phone
                                    </span>

                                    <strong>
                                        {selectedBooking.phone}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Event
                                    </span>

                                    <strong>
                                        {selectedBooking.eventType}
                                    </strong>

                                </div>

                                <div className="booking-detail">

                                    <span>
                                        Package
                                    </span>

                                    <strong>
                                        {selectedBooking.package
                                            ? `${selectedBooking.package} Package`
                                            : "Not provided"}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Package Price
                                    </span>

                                    <strong style={{ color: "#D4AF37" }}>
                                        {selectedBooking.price
                                            ? `₹${new Intl.NumberFormat("en-IN").format(selectedBooking.price)}`
                                            : "Not provided"}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Event Date
                                    </span>

                                    <strong>
                                        {selectedBooking.eventDate}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Guests
                                    </span>

                                    <strong>
                                        {selectedBooking.guests}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Venue
                                    </span>

                                    <strong>
                                        {selectedBooking.venue || "Not provided"}
                                    </strong>

                                </div>


                                <div className="booking-detail">

                                    <span>
                                        Status
                                    </span>

                                    <strong
                                        className={
                                            selectedBooking.status === "Confirmed"
                                                ? "booking-modal-confirmed"
                                                : selectedBooking.status === "Rejected"
                                                    ? "booking-modal-rejected"
                                                    : "booking-modal-pending"
                                        }
                                    >
                                        {selectedBooking.status}
                                    </strong>

                                </div>

                            </div>


                            {/* MESSAGE */}

                            <div className="booking-detail booking-message">

                                <span>
                                    Message
                                </span>

                                <p>
                                    {selectedBooking.message || "No message provided."}
                                </p>

                            </div>


                            {/* ACTION BUTTONS */}

                            {selectedBooking.status === "Pending" && (

                                <div className="booking-status-actions">

                                    <button
                                        className="booking-confirm-btn"
                                        onClick={() =>
                                            updateBookingStatus(
                                                selectedBooking._id,
                                                "Confirmed"
                                            )
                                        }
                                    >
                                        Confirm Booking
                                    </button>


                                    <button
                                        className="booking-reject-btn"
                                        onClick={() =>
                                            updateBookingStatus(
                                                selectedBooking._id,
                                                "Rejected"
                                            )
                                        }
                                    >
                                        Reject Booking
                                    </button>

                                </div>

                            )}

                        </div>


                        {/* FOOTER */}

                        <div className="booking-modal-footer">

                            <button
                                className="booking-modal-close-btn"
                                onClick={handleCloseModal}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </AdminLayout>

    );

}

export default AdminBookings;
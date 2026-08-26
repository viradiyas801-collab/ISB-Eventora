import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import "../../assets/css/admin/AdminEvents.css";

function AdminEvents() {

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Selected event for Manage modal
    const [selectedEvent, setSelectedEvent] = useState(null);

    // Add Event future feature modal
    const [showAddEventMessage, setShowAddEventMessage] = useState(false);


    // ========================================
    // FETCH EVENTS FROM MONGODB
    // ========================================

    useEffect(() => {

        fetch("http://localhost:5000/api/bookings/events")

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch events");
                }

                return response.json();

            })

            .then((data) => {

                setEvents(data);
                setLoading(false);

            })

            .catch((error) => {

                console.log("Event fetch error:", error);

                setError("Unable to load events.");

                setLoading(false);

            });

    }, []);


    // ========================================
    // CALCULATE SUMMARY
    // ========================================

    const totalEvents = events.length;

    const activeEvents = events.filter(
        (event) => event.status === "Active"
    ).length;

    const totalBookings = events.reduce(
        (total, event) => total + event.bookings,
        0
    );


    // ========================================
    // OPEN MANAGE MODAL
    // ========================================

    const handleManageEvent = (event) => {

        setSelectedEvent(event);

    };


    // ========================================
    // CLOSE MANAGE MODAL
    // ========================================

    const closeManageModal = () => {

        setSelectedEvent(null);

    };


    // ========================================
    // ADD EVENT
    // ========================================

    const handleAddEvent = () => {

        setShowAddEventMessage(true);

    };


    return (

        <AdminLayout
            title="Events"
            subtitle="Manage event categories and booking activity."
        >

            <div className="events-box">

                <div className="events-header">

                    <h2>Event Categories</h2>

                    <button
                        className="add-event-btn"
                        onClick={handleAddEvent}
                    >
                        + Add Event
                    </button>

                </div>


                {/* ========================================
                    LOADING
                ======================================== */}

                {loading && (

                    <p
                        style={{
                            color: "#64748B",
                            fontSize: "17px",
                            padding: "30px 0"
                        }}
                    >
                        Loading events...
                    </p>

                )}


                {/* ========================================
                    ERROR
                ======================================== */}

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


                {/* ========================================
                    EVENTS TABLE
                ======================================== */}

                {!loading && !error && (

                    <div className="events-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>Event</th>

                                    <th>Total Bookings</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {events.map((event, index) => (

                                    <tr key={index}>

                                        <td>

                                            <strong>
                                                {event.name}
                                            </strong>

                                        </td>


                                        <td>
                                            {event.bookings}
                                        </td>


                                        <td>

                                            <span className="event-active">
                                                {event.status}
                                            </span>

                                        </td>


                                        <td>

                                            <button
                                                className="manage-event-btn"
                                                onClick={() =>
                                                    handleManageEvent(event)
                                                }
                                            >
                                                Manage
                                            </button>

                                        </td>

                                    </tr>

                                ))}


                                {events.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                                color: "#64748B"
                                            }}
                                        >
                                            No events found.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* ========================================
                SUMMARY
            ======================================== */}

            {!loading && !error && (

                <div className="event-summary">

                    <div className="event-summary-card">

                        <h4>Total Events</h4>

                        <strong>
                            {totalEvents}
                        </strong>

                    </div>


                    <div className="event-summary-card">

                        <h4>Active Events</h4>

                        <strong>
                            {activeEvents}
                        </strong>

                    </div>


                    <div className="event-summary-card">

                        <h4>Total Bookings</h4>

                        <strong>
                            {totalBookings}
                        </strong>

                    </div>

                </div>

            )}


            {/* ========================================
                MANAGE EVENT MODAL
            ======================================== */}

            {selectedEvent && (

                <div
                    className="event-modal-overlay"
                    onClick={closeManageModal}
                >

                    <div
                        className="event-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="event-modal-header">

                            <h2>Manage Event</h2>

                            <button
                                className="event-modal-close"
                                onClick={closeManageModal}
                            >
                                ×
                            </button>

                        </div>


                        <div className="event-modal-content">

                            <div className="event-detail">

                                <span>Event Name</span>

                                <strong>
                                    {selectedEvent.name}
                                </strong>

                            </div>


                            <div className="event-detail">

                                <span>Total Bookings</span>

                                <strong>
                                    {selectedEvent.bookings}
                                </strong>

                            </div>


                            <div className="event-detail">

                                <span>Status</span>

                                <strong className="modal-event-status">
                                    {selectedEvent.status}
                                </strong>

                            </div>

                        </div>


                        <div className="event-modal-footer">

                            <button
                                className="event-modal-close-btn"
                                onClick={closeManageModal}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}


            {/* ========================================
                ADD EVENT FUTURE FEATURE MODAL
            ======================================== */}

            {showAddEventMessage && (

                <div
                    className="event-modal-overlay"
                    onClick={() => setShowAddEventMessage(false)}
                >

                    <div
                        className="event-modal small-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="event-modal-header">

                            <h2>Add Event</h2>

                            <button
                                className="event-modal-close"
                                onClick={() =>
                                    setShowAddEventMessage(false)
                                }
                            >
                                ×
                            </button>

                        </div>


                        <div className="event-modal-content">

                            <p className="future-feature-text">
                                Add Event functionality will be
                                implemented in a future update.
                            </p>

                        </div>


                        <div className="event-modal-footer">

                            <button
                                className="event-modal-close-btn"
                                onClick={() =>
                                    setShowAddEventMessage(false)
                                }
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

export default AdminEvents;
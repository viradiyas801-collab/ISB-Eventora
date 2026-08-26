import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import "../../assets/css/admin/AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [customers, setCustomers] = useState([]);

    const [loading, setLoading] = useState(true);

    // Fetch dashboard data
    useEffect(() => {

        Promise.all([

            fetch("http://localhost:5000/api/bookings")
                .then((response) => response.json()),

            fetch("http://localhost:5000/api/bookings/customers")
                .then((response) => response.json())

        ])
            .then(([bookingData, customerData]) => {

                setBookings(bookingData);
                setCustomers(customerData);

                setLoading(false);

            })
            .catch((error) => {

                console.log("Dashboard fetch error:", error);

                setLoading(false);

            });

    }, []);


    // Today's date
    const today = new Date();


    // Upcoming events
    const upcomingEvents = bookings.filter((booking) => {

        return new Date(booking.eventDate) >= today;

    });


    // Pending bookings
    const pendingBookings = bookings.filter((booking) => {

        return booking.status === "Pending";

    });


    // Latest 3 bookings
    const recentBookings = bookings.slice(0, 3);


    return (

        <AdminLayout
            title="Dashboard"
            subtitle="Welcome back, Admin!"
        >

            {/* Statistics */}

            <div className="dashboard-stats">

                <div className="dashboard-card">

                    <h4>Total Bookings</h4>

                    <strong>
                        {loading ? "..." : bookings.length}
                    </strong>

                </div>


                <div className="dashboard-card">

                    <h4>Upcoming Events</h4>

                    <strong>
                        {loading ? "..." : upcomingEvents.length}
                    </strong>

                </div>


                <div className="dashboard-card">

                    <h4>Total Customers</h4>

                    <strong>
                        {loading ? "..." : customers.length}
                    </strong>

                </div>


                <div className="dashboard-card">

                    <h4>Pending Requests</h4>

                    <strong>
                        {loading ? "..." : pendingBookings.length}
                    </strong>

                </div>

            </div>


            {/* Recent Bookings */}

            <div className="recent-bookings">

                <div className="dashboard-section-header">

                    <h2>
                        Recent Bookings
                    </h2>

                    <span
                        onClick={() => navigate("/admin/bookings")}
                        style={{ cursor: "pointer" }}
                    >
                        View All
                    </span>

                </div>


                <div className="dashboard-table-wrapper">

                    {loading ? (

                        <p
                            style={{
                                color: "#64748B",
                                padding: "30px"
                            }}
                        >
                            Loading bookings...
                        </p>

                    ) : (

                        <table>

                            <thead>

                                <tr>

                                    <th>Customer</th>

                                    <th>Event</th>

                                    <th>Date</th>

                                    <th>Status</th>

                                </tr>

                            </thead>


                            <tbody>

                                {recentBookings.length > 0 ? (

                                    recentBookings.map((booking) => (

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

                                                <span
                                                    className={
                                                        booking.status === "Confirmed"
                                                            ? "status-confirmed"
                                                            : booking.status === "Rejected"
                                                                ? "status-rejected"
                                                                : "status-pending"
                                                    }
                                                >
                                                    {booking.status}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            style={{
                                                textAlign: "center",
                                                padding: "30px",
                                                color: "#64748B"
                                            }}
                                        >
                                            No bookings found.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    )}

                </div>

            </div>


            {/* Quick Actions */}

            <div className="quick-actions">

                <h2>
                    Quick Actions
                </h2>


                <div className="quick-action-buttons">

                    <button
                        onClick={() =>
                            navigate("/admin/bookings")
                        }
                    >
                        Manage Bookings
                    </button>


                    <button
                        onClick={() =>
                            navigate("/admin/events")
                        }
                    >
                        Manage Events
                    </button>


                    <button
                        onClick={() =>
                            navigate("/admin/customers")
                        }
                    >
                        View Customers
                    </button>

                </div>

            </div>

        </AdminLayout>

    );

}

export default AdminDashboard;
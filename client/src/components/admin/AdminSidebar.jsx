import { NavLink, Link } from "react-router-dom";
import "../../assets/css/admin/AdminSidebar.css";

function AdminSidebar() {

    return (

        <aside className="admin-sidebar">

            <div className="admin-brand">
                <h2>ISB Eventora</h2>
                <p>Admin Panel</p>
            </div>

            <nav className="admin-nav">

                {/* Dashboard */}
                <NavLink
                    to="/admin/dashboard"
                    className={({ isActive }) =>
                        isActive
                            ? "admin-nav-link active"
                            : "admin-nav-link"
                    }
                >
                    Dashboard
                </NavLink>


                {/* Bookings */}
                <NavLink
                    to="/admin/bookings"
                    className={({ isActive }) =>
                        isActive
                            ? "admin-nav-link active"
                            : "admin-nav-link"
                    }
                >
                    Bookings
                </NavLink>


                {/* Events */}
                <NavLink
                    to="/admin/events"
                    className={({ isActive }) =>
                        isActive
                            ? "admin-nav-link active"
                            : "admin-nav-link"
                    }
                >
                    Events
                </NavLink>


                {/* Customers */}
                <NavLink
                    to="/admin/customers"
                    className={({ isActive }) =>
                        isActive
                            ? "admin-nav-link active"
                            : "admin-nav-link"
                    }
                >
                    Customers
                </NavLink>


                {/* Messages */}
                <NavLink
                    to="/admin/messages"
                    className={({ isActive }) =>
                        isActive
                            ? "admin-nav-link active"
                            : "admin-nav-link"
                    }
                >
                    Messages
                </NavLink>

            </nav>


            <Link to="/" className="back-website">
                ← Back to Website
            </Link>

        </aside>

    );
}

export default AdminSidebar;
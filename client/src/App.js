import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";

import Register from "./pages/Register";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import EventDetailsPage from "./pages/EventDetailsPage";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminMessages from "./pages/admin/AdminMessages";

function App() {

    return (

        <BrowserRouter>

            <ScrollToTop />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/events" element={<Events />} />

                <Route path="/booking" element={<Booking />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* Dynamic Event Details */}
                <Route path="/event/:eventName" element={<EventDetailsPage />} />

                <Route path="/admin" element={<AdminLogin />} />

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/bookings"
                    element={<AdminBookings />}
                />

                <Route
                    path="/admin/events"
                    element={<AdminEvents />}
                />

                <Route
                    path="/admin/customers"
                    element={<AdminCustomers />}
                />

                <Route
                    path="/admin/messages"
                    element={<AdminMessages />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
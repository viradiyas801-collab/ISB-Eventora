import React from "react";
import { Link, NavLink } from "react-router-dom";
import "../assets/css/Navbar.css";
import logo from "../assets/images/logo/isb-eventora-logo.png";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
        <div className="container">
            {/* Logo */}
            <Link className="navbar-brand" to="/">
            <img src={logo} alt="ISB Eventora Logo" className="logo" />
            </Link>

            {/* Mobile Menu Button */}
            <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
            >
            <span className="navbar-toggler-icon"></span>
            </button>

            {/* Menu */}
            <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                <NavLink to="/" className={({ isActive }) =>
                        isActive ? "nav-link active-link" : "nav-link"
                    }>

                    Home

                </NavLink>
                </li>

                <li className="nav-item">
                <NavLink to="/about" className={({ isActive }) =>
                    isActive ? "nav-link active-link" : "nav-link"
                    }>

                    About

                </NavLink>
                </li>

                <li className="nav-item">
                <NavLink to="/events" className={({ isActive }) =>
                    isActive ? "nav-link active-link" : "nav-link"
                    }>
                        
                    Events
                    
                </NavLink>
                </li>

                <li className="nav-item">
                <NavLink to="/booking" className={({ isActive }) =>
                    isActive ? "nav-link active-link" : "nav-link"
                    }>
                    
                    Booking
                    
                </NavLink>
                </li>

                <li className="nav-item">
                <NavLink to="/contact" className={({ isActive }) =>
                        isActive ? "nav-link active-link" : "nav-link"
                    }>
                    
                    Contact
                    
                </NavLink>
                </li>
            </ul>

            <div className="d-flex">
                <Link to="/login" className="btn btn-outline-primary me-2">
                    Login
                </Link>

                <Link to="/booking" className="btn btn-primary">
                    Book Now
                </Link>
            </div>
            </div>
        </div>
        </nav>
    );
}

export default Navbar;

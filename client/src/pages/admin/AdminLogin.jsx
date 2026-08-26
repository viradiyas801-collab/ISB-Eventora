import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../assets/css/admin/AdminLogin.css";

function AdminLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        // Temporary admin login
        if (email === "isbeventora@gmail.com" && password === "ISB262507") {

            navigate("/admin/dashboard");

        } else {

            alert("Invalid Admin Email or Password");

        }
    };

    return (

        <div className="admin-login-page">

            <div className="admin-login-box">

                <div className="admin-login-logo">
                    <h2>ISB Eventora</h2>
                    <p>Admin Panel</p>
                </div>

                <h3>Admin Login</h3>

                <p className="admin-login-subtitle">
                    Login to manage your event bookings.
                </p>

                <form onSubmit={handleLogin}>

                    <div className="admin-input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter admin email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="admin-input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="admin-login-btn"
                    >
                        Login to Dashboard
                    </button>

                </form>

                <Link
                    to="/"
                    className="admin-back-home"
                >
                    ← Back to Website
                </Link>

            </div>

        </div>

    );
}

export default AdminLogin;
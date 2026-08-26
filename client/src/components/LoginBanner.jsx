import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/LoginBanner.css";
import loginBanner from "../assets/images/login/login-banner.png";

function LoginBanner() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    // ========================================
    // LOGIN
    // ========================================

    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");


        // Check fields

        if (!email || !password) {

            setError("Please enter email and password.");

            return;

        }


        setLoading(true);


        try {

            const response = await fetch(
                "http://localhost:5000/api/users/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            // Login failed

            if (!response.ok) {

                setError(
                    data.message || "Invalid email or password."
                );

                setLoading(false);

                return;

            }


            // Login successful

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );


            setLoading(false);


            // Go to home page

            navigate("/");


        } catch (error) {

            console.log("Login error:", error);

            setError(
                "Unable to connect to server. Please try again."
            );

            setLoading(false);

        }

    };


    return (

        <section
            className="login-banner"
            style={{
                backgroundImage: `linear-gradient(rgba(15,23,42,.75),rgba(15,23,42,.75)), url(${loginBanner})`,
            }}
        >

            <div className="login-overlay">


                {/* LEFT SIDE */}

                <div className="login-left">

                    <span className="welcome-text">
                        WELCOME BACK
                    </span>


                    <h1>

                        Your Dream Event
                        <br />
                        Starts Here

                    </h1>


                    <p>

                        Access your account, manage bookings,
                        and organize unforgettable events with ease.

                    </p>

                </div>


                {/* RIGHT SIDE */}

                <div className="login-card">

                    <h2>Login</h2>


                    {/* ERROR */}

                    {error && (

                        <div
                            style={{
                                color: "#dc2626",
                                backgroundColor: "#fee2e2",
                                padding: "12px",
                                borderRadius: "8px",
                                marginBottom: "15px",
                                textAlign: "center"
                            }}
                        >

                            {error}

                        </div>

                    )}


                    <form onSubmit={handleLogin}>


                        {/* EMAIL */}

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                            }}
                            required
                        />


                        {/* PASSWORD */}

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError("");
                            }}
                            required
                        />


                        <div className="login-options">


                            <label>

                                <input
                                    type="checkbox"
                                />

                                Remember Me

                            </label>


                            <a href="login">
                                Forgot Password?
                            </a>


                        </div>


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }

                        </button>


                    </form>


                    <p className="signup-text">

                        Don't have an account?

                        <Link to="/register">
                            Create Account
                        </Link>

                    </p>


                </div>

            </div>

        </section>

    );

}

export default LoginBanner;
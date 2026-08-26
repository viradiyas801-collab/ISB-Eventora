import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/Register.css";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    // ========================================
    // HANDLE INPUT CHANGE
    // ========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        // Remove error from this field
        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess("");
    };


    // ========================================
    // REGISTER
    // ========================================

    const handleRegister = async (e) => {

        e.preventDefault();

        const {
            name,
            email,
            phone,
            password,
            confirmPassword
        } = formData;


        let newErrors = {};


        // ========================================
        // NAME
        // ========================================

        if (!name.trim()) {

            newErrors.name = "Full name is required.";

        }


        // ========================================
        // EMAIL
        // ========================================

        if (!email.trim()) {

            newErrors.email = "Email address is required.";

        }


        // ========================================
        // MOBILE
        // ========================================

        const mobileRegex = /^[0-9]{10}$/;

        if (!mobileRegex.test(phone)) {

            newErrors.phone =
                "Mobile number must contain exactly 10 digits.";

        }


        // ========================================
        // PASSWORD
        // ========================================

        const passwordRegex =
            /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{5,19}$/;

        if (!passwordRegex.test(password)) {

            newErrors.password =
                "Password must be 6–20 characters, start with a capital letter, contain one number and one special character.";

        }


        // ========================================
        // CONFIRM PASSWORD
        // ========================================

        if (password !== confirmPassword) {

            newErrors.confirmPassword =
                "Passwords do not match.";

        }


        // ========================================
        // SHOW ERRORS
        // ========================================

        if (Object.keys(newErrors).length > 0) {

            setErrors(newErrors);

            return;

        }


        // ========================================
        // SEND DATA TO BACKEND
        // ========================================

        setErrors({});
        setSuccess("");
        setLoading(true);


        try {

            const response = await fetch(
                "http://localhost:5000/api/users/register",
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

                setErrors({
                    general: data.message || "Registration failed."
                });

                setLoading(false);

                return;

            }


            // ========================================
            // SUCCESS
            // ========================================

            setSuccess("Account created successfully!");

            setLoading(false);


            // Go to login after 1.5 seconds

            setTimeout(() => {

                navigate("/login");

            }, 1500);


        } catch (error) {

            console.log("Registration error:", error);

            setErrors({
                general:
                    "Unable to connect to server. Please try again."
            });

            setLoading(false);

        }

    };


    return (

        <div className="register-page">

            <div className="register-card">


                {/* Header */}

                <div className="register-header">

                    <h1>Create Account</h1>

                    <p>
                        Join ISB Eventora and start planning your perfect event.
                    </p>

                </div>


                {/* General Error */}

                {errors.general && (

                    <div className="register-error">
                        {errors.general}
                    </div>

                )}


                {/* Success */}

                {success && (

                    <div className="register-success">
                        {success}
                    </div>

                )}


                <form onSubmit={handleRegister}>


                    {/* Full Name */}

                    <div className="register-input-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? "input-error" : ""}
                        />

                        {errors.name && (
                            <small className="field-error">
                                {errors.name}
                            </small>
                        )}

                    </div>


                    {/* Email */}

                    <div className="register-input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? "input-error" : ""}
                        />

                        {errors.email && (
                            <small className="field-error">
                                {errors.email}
                            </small>
                        )}

                    </div>


                    {/* Mobile */}

                    <div className="register-input-group">

                        <label>Mobile Number</label>

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter 10 digit mobile number"
                            value={formData.phone}
                            maxLength="10"
                            onChange={(e) => {

                                const value = e.target.value;

                                if (
                                    /^[0-9]*$/.test(value) &&
                                    value.length <= 10
                                ) {

                                    handleChange(e);

                                }

                            }}
                            className={errors.phone ? "input-error" : ""}
                        />

                        {errors.phone && (
                            <small className="field-error">
                                {errors.phone}
                            </small>
                        )}

                    </div>


                    {/* Password */}

                    <div className="register-input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Create a secure password"
                            value={formData.password}
                            minLength="6"
                            maxLength="20"
                            onChange={handleChange}
                            className={errors.password ? "input-error" : ""}
                        />

                        <small className="password-hint">
                            6–20 characters, first letter uppercase,
                            at least one number and one special character.
                        </small>

                        {errors.password && (
                            <small className="field-error">
                                {errors.password}
                            </small>
                        )}

                    </div>


                    {/* Confirm Password */}

                    <div className="register-input-group">

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            minLength="6"
                            maxLength="20"
                            onChange={handleChange}
                            className={
                                errors.confirmPassword
                                    ? "input-error"
                                    : ""
                            }
                        />

                        {errors.confirmPassword && (
                            <small className="field-error">
                                {errors.confirmPassword}
                            </small>
                        )}

                    </div>


                    {/* Create Account */}

                    <button
                        type="submit"
                        className="register-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Create Account"
                        }

                    </button>

                </form>


                {/* Login */}

                <p className="register-login-text">

                    Already have an account?

                    <Link to="/login">
                        Login
                    </Link>

                </p>


                {/* Back */}

                <Link
                    to="/"
                    className="register-back-home"
                >
                    ← Back to Website
                </Link>


            </div>

        </div>

    );

}

export default Register;
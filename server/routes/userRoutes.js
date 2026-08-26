const express = require("express");
const User = require("../models/User");

const router = express.Router();


// ========================================
// REGISTER NEW USER
// ========================================

router.post("/register", async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            password,
            confirmPassword
        } = req.body;


        // Check all fields

        if (
            !name ||
            !email ||
            !phone ||
            !password ||
            !confirmPassword
        ) {

            return res.status(400).json({
                message: "Please fill in all fields."
            });

        }


        // Mobile validation

        const mobileRegex = /^[0-9]{10}$/;

        if (!mobileRegex.test(phone)) {

            return res.status(400).json({
                message: "Mobile number must contain exactly 10 digits."
            });

        }


        // Password validation

        const passwordRegex =
            /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{5,19}$/;

        if (!passwordRegex.test(password)) {

            return res.status(400).json({
                message:
                    "Password must be 6–20 characters, start with a capital letter, contain at least one number and one special character."
            });

        }


        // Confirm password

        if (password !== confirmPassword) {

            return res.status(400).json({
                message: "Password and Confirm Password do not match."
            });

        }


        // Check existing email

        const existingUser = await User.findOne({
            email: email
        });

        if (existingUser) {

            return res.status(400).json({
                message: "Email is already registered."
            });

        }


        // Create user

        const user = new User({
            name,
            email,
            phone,
            password
        });


        const savedUser = await user.save();


        res.status(201).json({
            message: "Account created successfully!",
            user: savedUser
        });

    } catch (error) {

        console.log("Registration error:", error);

        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });

    }

});

// ========================================
// USER LOGIN
// ========================================

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check fields
        if (!email || !password) {

            return res.status(400).json({
                message: "Please enter email and password."
            });

        }

        // Find user
        const user = await User.findOne({
            email: email
        });

        if (!user) {

            return res.status(400).json({
                message: "Invalid email or password."
            });

        }

        // Check password
        if (user.password !== password) {

            return res.status(400).json({
                message: "Invalid email or password."
            });

        }

        // Login successful
        res.status(200).json({

            message: "Login successful!",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }

        });

    } catch (error) {

        console.log("Login error:", error);

        res.status(500).json({
            message: "Login failed",
            error: error.message
        });

    }

});

module.exports = router;
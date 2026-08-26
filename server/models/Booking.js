const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        eventType: {
            type: String,
            required: true
        },

        package: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        eventDate: {
            type: String,
            required: true
        },

        guests: {
            type: Number,
            required: true
        },

        venue: {
            type: String,
            required: true
        },

        message: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Booking", bookingSchema);
const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();


// ========================================
// GET ALL CUSTOMERS
// ========================================

router.get("/customers", async (req, res) => {

    try {

        const customers = await Booking.aggregate([

            {
                $group: {
                    _id: "$email",
                    name: { $first: "$name" },
                    email: { $first: "$email" },
                    phone: { $first: "$phone" },
                    events: { $sum: 1 }
                }
            },

            {
                $project: {
                    _id: 0,
                    name: 1,
                    email: 1,
                    phone: 1,
                    events: 1,

                    status: {
                        $cond: [
                            { $gt: ["$events", 0] },
                            "Active",
                            "Inactive"
                        ]
                    }
                }
            },

            {
                $sort: {
                    name: 1
                }
            }

        ]);

        res.status(200).json(customers);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch customers",
            error: error.message
        });

    }

});


// ========================================
// GET EVENT-WISE BOOKING SUMMARY
// ========================================

router.get("/events", async (req, res) => {

    try {

        const eventNames = [
            "Wedding",
            "Birthday",
            "Baby Shower",
            "Engagement",
            "Anniversary",
            "Custom Event"
        ];


        const eventSummary = await Booking.aggregate([

            {
                $group: {
                    _id: "$eventType",
                    bookings: { $sum: 1 }
                }
            }

        ]);


        const events = eventNames.map((eventName) => {

            const foundEvent = eventSummary.find(
                (event) => event._id === eventName
            );


            return {

                name: eventName,

                bookings: foundEvent
                    ? foundEvent.bookings
                    : 0,

                status: "Active"

            };

        });


        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({

            message: "Failed to fetch event summary",
            error: error.message

        });

    }

});


// ========================================
// CREATE NEW BOOKING
// ========================================

router.post("/", async (req, res) => {

    try {

        console.log("================================");
        console.log("NEW BOOKING DATA:");
        console.log(req.body);
        console.log("PACKAGE:", req.body.package);
        console.log("PRICE:", req.body.price);
        console.log("================================");


        const booking = new Booking({

            name: req.body.name,

            email: req.body.email,

            phone: req.body.phone,

            eventType: req.body.eventType,

            package: req.body.package,

            price: Number(req.body.price),

            eventDate: req.body.eventDate,

            guests: Number(req.body.guests),

            venue: req.body.venue,

            message: req.body.message

        });


        const savedBooking = await booking.save();


        console.log("SAVED BOOKING:");
        console.log(savedBooking);


        res.status(201).json({

            message: "Booking created successfully!",

            booking: savedBooking

        });

    } catch (error) {

        console.log("BOOKING SAVE ERROR:");
        console.log(error);

        res.status(500).json({

            message: "Booking failed",

            error: error.message

        });

    }

});


// ========================================
// GET ALL BOOKINGS
// ========================================

router.get("/", async (req, res) => {

    try {

        const bookings = await Booking
            .find()
            .sort({ createdAt: -1 });


        res.status(200).json(bookings);

    } catch (error) {

        res.status(500).json({

            message: "Failed to fetch bookings",

            error: error.message

        });

    }

});


// ========================================
// UPDATE BOOKING STATUS
// ========================================

router.patch("/:id/status", async (req, res) => {

    try {

        const { status } = req.body;


        if (
            !["Pending", "Confirmed", "Rejected"]
                .includes(status)
        ) {

            return res.status(400).json({

                message: "Invalid booking status"

            });

        }


        const updatedBooking =
            await Booking.findByIdAndUpdate(

                req.params.id,

                {
                    status: status
                },

                {
                    new: true
                }

            );


        if (!updatedBooking) {

            return res.status(404).json({

                message: "Booking not found"

            });

        }


        res.status(200).json({

            message: "Booking status updated successfully!",

            booking: updatedBooking

        });

    } catch (error) {

        res.status(500).json({

            message: "Failed to update booking status",

            error: error.message

        });

    }

});


module.exports = router;
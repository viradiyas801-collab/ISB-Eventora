const express = require("express");
const Message = require("../models/Message");

const router = express.Router();


// ========================================
// CREATE NEW MESSAGE
// ========================================

router.post("/", async (req, res) => {

    try {

        const message = new Message(req.body);

        const savedMessage = await message.save();

        res.status(201).json({
            message: "Message sent successfully!",
            data: savedMessage
        });

    } catch (error) {

        res.status(500).json({
            message: "Message sending failed",
            error: error.message
        });

    }

});


// ========================================
// GET ALL MESSAGES
// ========================================

router.get("/", async (req, res) => {

    try {

        const messages = await Message
            .find()
            .sort({ createdAt: -1 });

        res.status(200).json(messages);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch messages",
            error: error.message
        });

    }

});

// Mark message as Read
router.put("/:id/read", async (req, res) => {

    try {

        const message = await Message.findByIdAndUpdate(
            req.params.id,
            { status: "Read" },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({
                message: "Message not found"
            });
        }

        res.json(message);

    } catch (error) {

        res.status(500).json({
            message: "Failed to update message status",
            error: error.message
        });

    }

});

module.exports = router;
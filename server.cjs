
// Load variables from the .env file
require("dotenv").config();

// Import required packages
const express = require("express");
const cors = require("cors");
const formData = require("form-data");
const Mailgun = require("mailgun.js");

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Set the port
const PORT = 5000;

// Store subscribed email addresses
const subscribers = [];

// Check environment variables
if (!process.env.MAILGUN_API_KEY || !process.env.MAILGUN_DOMAIN) {
    console.error("Mailgun configuration is missing in .env file.");
}

// Create Mailgun client
const mailgun = new Mailgun(formData);

const mg = mailgun.client({
    username: "api",
    key: process.env.MAILGUN_API_KEY
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "Newsletter server is running!"
    });
});

// Newsletter subscription route
app.post("/subscribe", async (req, res) => {

    const email = req.body?.email?.trim();

    console.log("New subscription request:", email);

    // Check if email is missing
    if (!email) {
        return res.status(400).json({
            message: "Email is required."
        });
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            message: "Please enter a valid email address."
        });
    }

    // Check if email is already subscribed
    if (subscribers.includes(email.toLowerCase())) {
        return res.status(409).json({
            message: "This email is already subscribed."
        });
    }

    // Check Mailgun configuration
    if (!process.env.MAILGUN_API_KEY || !process.env.MAILGUN_DOMAIN) {
        return res.status(500).json({
            message: "Mailgun configuration is missing."
        });
    }

    try {
        // Send welcome email using Mailgun
        const result = await mg.messages.create(
            process.env.MAILGUN_DOMAIN,
            {
                from: `DEV@Deakin <mailgun@${process.env.MAILGUN_DOMAIN}>`,
                to: [email],
                subject: "Welcome to DEV@Deakin!",
                text: "Welcome to DEV@Deakin! Thank you for subscribing to our newsletter."
            }
        );

        console.log("Email sent successfully:", result);

        // Add email to subscribers array
        subscribers.push(email.toLowerCase());

        console.log("Subscribers list:", subscribers);

        // Return successful response
        return res.status(200).json({
            message: "Welcome email sent successfully!",
            email: email
        });

    } catch (error) {
        console.error("Email sending failed:", error);

        return res.status(500).json({
            message: "Failed to send welcome email."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

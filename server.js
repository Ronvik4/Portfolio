/**
 * Contact Form Backend Server
 * Handles form submissions and sends email notifications
 */

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const http = require("http");
const socketIo = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // You can change this to your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use App Password for Gmail
  },
});

// Store for real-time notifications (in production, use Redis or a database)
const notifications = [];

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Portfolio Backend API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      contact: "POST /api/contact",
      notifications: "GET /api/notifications",
      markRead: "PATCH /api/notifications/:id/read",
    },
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// Contact form submission endpoint
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "All fields are required",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: "Invalid email address",
      });
    }

    // Create notification object
    const notification = {
      id: Date.now().toString(),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };

    // Add to notifications array
    notifications.unshift(notification);

    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
      subject: `New Contact Form Submission from ${name}`,
      html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">New Contact Form Submission</h2>
                    <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Message:</strong></p>
                        <p style="background-color: white; padding: 15px; border-radius: 4px; margin-top: 10px;">
                            ${message.replace(/\n/g, "<br>")}
                        </p>
                    </div>
                    <p style="color: #64748b; font-size: 12px;">
                        Received at: ${new Date().toLocaleString()}
                    </p>
                </div>
            `,
      replyTo: email,
    };

    await transporter.sendMail(mailOptions);

    // Emit real-time notification to connected clients
    io.emit("new-message", notification);

    res.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    res.status(500).json({
      success: false,
      error: "Failed to send message. Please try again later.",
    });
  }
});

// Get all notifications (for admin panel)
app.get("/api/notifications", (req, res) => {
  res.json({
    success: true,
    notifications: notifications.slice(0, 50), // Return last 50 notifications
  });
});

// Mark notification as read
app.patch("/api/notifications/:id/read", (req, res) => {
  const notification = notifications.find((n) => n.id === req.params.id);
  if (notification) {
    notification.read = true;
    res.json({ success: true, notification });
  } else {
    res.status(404).json({ success: false, error: "Notification not found" });
  }
});

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Send current notifications to newly connected client
  socket.emit("notifications", notifications.slice(0, 50));

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Email notifications enabled`);
  console.log(`🔔 Real-time notifications enabled`);
});

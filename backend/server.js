const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const employeeRoutes = require("./routes/employeeRoutes");
require('dotenv').config(); // Load .env file

const app = express();

// Allowed origins: frontend dev server + any configured FRONTEND_ORIGIN
const allowedOrigins = [
    process.env.FRONTEND_ORIGIN,
    "http://localhost:5173",
    "http://127.0.0.1:5173"
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (curl, mobile apps, server-to-server)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true
}));

app.use(express.json());

// Use environment variable for MongoDB URI, fall back to local default
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/employee_management")
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.log(err));

app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.send("Employee Management System API is running");
});

// Central error handler: hides stack traces from clients
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ message: "Invalid JSON" });
    }
    console.error(err.message);
    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
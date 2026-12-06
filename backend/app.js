
const express = require("express");
const cors = require("cors");

// Import routes
const codeforcesRoutes = require("./routes/codeforces.routes");

// Import error middleware
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

// 1. Global middlewares
app.use(cors());
app.use(express.json());

// 2. Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DSA Intelligence backend is running!"
    });
});

// 3. Register Codeforces routes
app.use("/api/codeforces", codeforcesRoutes);

// 4. Centralized error handling
app.use(errorMiddleware);

module.exports = app;

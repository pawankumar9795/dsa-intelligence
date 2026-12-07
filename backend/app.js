import express from "express";
import cors from "cors";

import codeforcesRoutes from "./routes/codeforces.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DSA Intelligence backend is running!"
    });
});

// Codeforces routes
app.use("/api/codeforces", codeforcesRoutes);

// Centralized error handling
app.use(errorMiddleware);

export default app;
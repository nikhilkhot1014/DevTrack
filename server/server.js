import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

// Middleware (must come before routes)
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ success: true, message: "DevTrack API is running" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// 404 handler (must come after all routes)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const status = Number.isInteger(error.status) ? error.status : 500;
  const message =
    error.type === "entity.parse.failed"
      ? "Invalid JSON request body"
      : status >= 500
        ? "Internal server error"
        : "Request could not be processed";

  res.status(status).json({ success: false, message });
});

export const startServer = async () => {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    throw new Error("MONGO_URI and JWT_SECRET must be configured");
  }

  await connectDB();
  const port = process.env.PORT || 5000;
  return app.listen(port, () => {
    console.log(`DevTrack server running on port ${port}`);
  });
};

if (process.env.NODE_ENV !== "test") {
  startServer().catch(() => {
    console.error("DevTrack server failed to start. Check required configuration and database availability.");
    process.exitCode = 1;
  });
}

export default app;
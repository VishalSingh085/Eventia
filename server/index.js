// index.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./db/connection.js";

import userRoutes from "./routes/user.routes.js";
import eventRoutes from "./routes/event.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Routes
app.use("/user", userRoutes);
app.use("/event", eventRoutes);
app.use("/booking", bookingRoutes);

app.get("/", (req, res) => {
  res.send("🚀 API is running successfully!");
});

app.use((req, res) => {
  res.status(404).json({ message: "❌ Route not found" });
});

// Start server only if not in test environment
if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    app.listen(PORT, () =>
      console.log(`✅ Server is running on port ${PORT}`)
    );
  });
}

// export default app;

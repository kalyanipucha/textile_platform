// backend/server.js
import dotenv from "dotenv";
import express from "express";
import cors from "cors";


// Routes
import aiRoutes from "./routes/aiRoutes.js";
import chatbotRoutes from "./routes/chatbot.js";
import ngoRoutes from "./routes/ngos.js";

// Initialize env variables
dotenv.config();
console.log("API Key exists:", !!process.env.OPENAI_API_KEY);
console.log("PORT:", process.env.PORT);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base routes
app.use("/api/ai", aiRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/ngos", ngoRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("Textile Waste Management Backend is running 🚀");
});

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

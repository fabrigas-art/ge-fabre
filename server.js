const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const clientsRoutes = require("./routes/clients");

dotenv.config();

const app = express();
app.use(express.json());

// Simple request logger to help debug connectivity
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Serve static frontend from /public
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/clients", clientsRoutes);

// Serve index.html for root requests
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 404 for other API routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
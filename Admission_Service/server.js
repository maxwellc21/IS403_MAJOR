const express = require("express");
const app = express();

const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello, this is my server!");
});

// Example API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Server is running successfully" });
});

// Example POST route
app.post("/api/data", (req, res) => {
  const data = req.body;
  res.json({
    message: "Data received",
    receivedData: data
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
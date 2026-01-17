const express = require("express");
const cors = require("cors");
const farmerRoutes = require("./routes/farmerRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", farmerRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Farmer Certification Portal API" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;


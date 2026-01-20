require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");
const amcRoutes = require("./routes/amcRoutes");

const app = express();

// =====================
// Middlewares
// =====================
app.use(cors());
app.use(express.json());

// =====================
// Health Check
// =====================
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "SHIVSIR backend running (JSON storage mode)"
  });
});

// =====================
// API Routes
// =====================
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/amc", require("./routes/amcRoutes"));


// =====================
// Server Start
// =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SHIVSIR server running on port ${PORT}`);
});

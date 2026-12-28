const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const applianceRoutes = require("./routes/appliances");

dotenv.config();

const app = express();


// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());

app.use(express.json());


// ===============================
// DATABASE
// ===============================

connectDB();


// ===============================
// TEST ROUTE
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "EcoWatt Backend is running successfully!",
  });
});


// ===============================
// AUTH ROUTES
// ===============================

app.use("/api/auth", authRoutes);


// ===============================
// APPLIANCE ROUTES
// ===============================

app.use("/api/appliances", applianceRoutes);


// ===============================
// SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `EcoWatt server running on http://localhost:${PORT}`
  );
});
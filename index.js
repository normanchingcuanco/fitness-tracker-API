// ===============================
// Dependencies
// ===============================
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ===============================
// App Initialization
// ===============================
const app = express();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// MongoDB Connection
// ===============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed");
    console.error(err);
  });

// ===============================
// Basic Test Route
// ===============================
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Fitness Tracker API is running"
  });
});

// ===============================
// Routes Middleware
// ===============================
const workoutRoutes = require("./routes/workout");
const userRoutes = require("./routes/user");

app.use("/workouts", workoutRoutes);
app.use("/users", userRoutes);

// ===============================
// Server Start
// ===============================
const PORT = process.env.PORT || 4000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = { app, mongoose };
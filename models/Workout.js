const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"]
    },
    name: {
      type: String,
      required: [true, "Workout name is required"],
      trim: true
    },
    duration: {
      type: String,
      required: [true, "Workout duration is required"],
      trim: true
    },
    dateAdded: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      default: "pending"
    }
  },
  { timestamps: false }
);

// Prevent OverwriteModelError during dev reloads
module.exports = mongoose.models.Workout || mongoose.model("Workout", workoutSchema);
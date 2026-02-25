const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, "Password is required"]
    },
    createdOn: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: false }
);

// Prevent OverwriteModelError during dev reloads
module.exports = mongoose.models.User || mongoose.model("User", userSchema);
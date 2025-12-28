const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: String,
  targetSteps: Number,
  targetCalories: Number,
  targetWorkouts: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Goal", goalSchema);

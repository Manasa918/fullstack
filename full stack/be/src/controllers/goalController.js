const Goal = require("../models/Goal");

// CREATE GOAL
exports.createGoal = async (req, res) => {
  const goal = new Goal(req.body);
  await goal.save();
  res.json({ message: "Goal created", goal });
};

// GET ALL GOALS
exports.getGoals = async (req, res) => {
  const { userId } = req.query;
  const goals = await Goal.find({ userId });
  res.json(goals);
};

// UPDATE GOAL
exports.updateGoal = async (req, res) => {
  const { id } = req.params;
  const updatedGoal = await Goal.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updatedGoal);
};

// DELETE GOAL
exports.deleteGoal = async (req, res) => {
  const { id } = req.params;
  await Goal.findByIdAndDelete(id);
  res.json({ message: "Goal deleted successfully" });
};

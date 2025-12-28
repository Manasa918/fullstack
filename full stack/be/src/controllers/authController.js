const User = require("../models/User");

// SIGNUP
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  const user = new User({ name, email, password });
  await user.save();

  res.json({ message: "User registered successfully" });
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", userId: user._id });
};

// LOGOUT
exports.logout = (req, res) => {
  res.json({ message: "Logout successful" });
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  const { userId, newPassword } = req.body;

  await User.findByIdAndUpdate(userId, { password: newPassword });

  res.json({ message: "Password changed successfully" });
};

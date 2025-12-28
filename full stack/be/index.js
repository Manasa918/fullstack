const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");   // 👈 ADD THIS
const connectDB = require("./src/config/db");

dotenv.config();                    // 👈 LOAD .env FIRST

const authRoutes = require("./src/routes/authRoutes");
const goalRoutes = require("./src/routes/goalRoutes");

const app = express();

connectDB();                        // 👈 AFTER dotenv.config()

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", goalRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

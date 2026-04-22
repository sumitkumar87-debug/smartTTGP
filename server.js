const timetableRoutes = require("./routes/timetableRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const authRoutes = require("./routes/authRoutes");
// Middleware
// ✅ Middleware
app.use(cors({
  origin: "*"
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/timetable", timetableRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require("express");
const router = express.Router();

const {
  createTimetable,
  getTimetable
} = require("../controllers/timetableController");

// Create timetable
router.post("/", createTimetable);

// Get timetable by userId
router.get("/:userId", getTimetable);

module.exports = router;
const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  subjects: [
    {
      name: String,
      difficulty: String,
      hours: Number
    }
  ],
  schedule: [
    {
      day: String,
      slots: [String]
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Timetable", timetableSchema);
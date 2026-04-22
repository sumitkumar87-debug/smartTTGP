const Timetable = require("../models/Timetable");

function generateSchedule(subjects) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  let schedule = [];

  let subjectQueue = [];

  // Add subjects based on hours
  subjects.forEach(sub => {
    for (let i = 0; i < sub.hours; i++) {
      subjectQueue.push(sub.name);
    }
  });

  let index = 0;

  days.forEach(day => {
    let slots = [];

    for (let i = 0; i < 2; i++) {
      if (index < subjectQueue.length) {
        slots.push(subjectQueue[index]);
        index++;
      }
    }

    schedule.push({ day, slots });
  });

  return schedule;
}
// Create timetable
exports.createTimetable = async (req, res) => {
  try {
    const { userId, subjects } = req.body;

    //generate schedule automatically
    const schedule = generateSchedule(subjects);
    const timetable = await Timetable.create({
      userId,
      subjects,
      schedule
    });

    res.json(timetable);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

// Get timetable by user
exports.getTimetable = async (req, res) => {
  try {
    const timetables = await Timetable.find({
      userId: req.params.userId
    });

    res.json(timetables);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};
const Workout = require("../models/Workout");

const addWorkout = async (req, res) => {
  try {
    const { name, duration } = req.body;

    if (!name || !duration) {
      return res.status(400).json({ message: "Name and duration are required" });
    }

    await Workout.create({
      userId: req.user.id,
      name: name.trim(),
      duration: duration.trim()
      // dateAdded + status handled by schema defaults
    });

    return res.status(201).json({ message: "Workout successfully added" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user.id }).sort({ dateAdded: -1 });
    return res.status(200).json(workouts);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// NOTE: Do not pass id in request body.
// We will use req.params.id for update/delete/complete.
const updateWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, duration } = req.body;

    if (!name && !duration) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const updated = await Workout.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      {
        ...(name ? { name: name.trim() } : {}),
        ...(duration ? { duration: duration.trim() } : {})
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Workout not found" });
    }

    return res.status(200).json({ message: "Workout successfully updated" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Workout.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!deleted) {
      return res.status(404).json({ message: "Workout not found" });
    }

    return res.status(200).json({ message: "Workout successfully deleted" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const completeWorkoutStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Workout.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { status: "completed" },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Workout not found" });
    }

    return res.status(200).json({ message: "Workout status successfully updated to completed" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  addWorkout,
  getMyWorkouts,
  updateWorkout,
  deleteWorkout,
  completeWorkoutStatus
};
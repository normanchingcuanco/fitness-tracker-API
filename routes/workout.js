const express = require("express");
const router = express.Router();

const auth = require("../auth");
const workoutController = require("../controllers/workout");

// Matches fitnessApp.json endpoints under /workouts
router.post("/addWorkout", auth, workoutController.addWorkout);
router.get("/getMyWorkouts", auth, workoutController.getMyWorkouts);

// IMPORTANT: "Do not pass id in request body" → use params
router.put("/updateWorkout/:id", auth, workoutController.updateWorkout);
router.delete("/deleteWorkout/:id", auth, workoutController.deleteWorkout);
router.patch("/completeWorkoutStatus/:id", auth, workoutController.completeWorkoutStatus);

module.exports = router;
const express = require('express');
const router = express.Router();
const { 
  addWorkout, 
  getMyWorkouts, 
  updateWorkout, 
  deleteWorkout, 
  completeWorkoutStatus 
} = require('../controllers/workout.controller');
const { verify } = require('../auth/jwt');

router.post('/addWorkout', verify, addWorkout);
router.get('/getMyWorkouts', verify, getMyWorkouts);
router.patch('/updateWorkout/:workoutId', verify, updateWorkout);
router.delete('/deleteWorkout/:workoutId', verify, deleteWorkout);
router.patch('/completeWorkoutStatus/:workoutId', verify, completeWorkoutStatus);

module.exports = router;
const Workout = require('../models/Workout');

// POST /workouts/addWorkout
module.exports.addWorkout = async (req, res) => {
  try {
    const { name, duration, status } = req.body;

    const newWorkout = new Workout({
      userId: req.user.id,
      name,
      duration,
      status: status || 'pending'
    });

    await newWorkout.save();

    return res.status(201).json(newWorkout);
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// GET /workouts/getMyWorkouts
module.exports.getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user.id });

    return res.status(200).json({ workouts });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// PATCH /workouts/updateWorkout/:workoutId
module.exports.updateWorkout = async (req, res) => {
  try {
    const { workoutId } = req.params;
    const { name, duration, status } = req.body;

    const workout = await Workout.findById(workoutId);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    // FIX: Convert both to String before comparing (userId is String, req.user.id is ObjectId)
    if (workout.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You can only update your own workouts' });
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
      workoutId,
      { name, duration, status },
      { new: true }
    );

    return res.status(200).json({ 
      message: 'Workout updated successfully',
      updatedWorkout 
    });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// DELETE /workouts/deleteWorkout/:workoutId
module.exports.deleteWorkout = async (req, res) => {
  try {
    const { workoutId } = req.params;

    const workout = await Workout.findById(workoutId);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    // FIX: Convert both to String before comparing
    if (workout.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You can only delete your own workouts' });
    }

    await Workout.findByIdAndDelete(workoutId);

    return res.status(200).json({ message: 'Workout deleted successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

// PATCH /workouts/completeWorkoutStatus/:workoutId
module.exports.completeWorkoutStatus = async (req, res) => {
  try {
    const { workoutId } = req.params;

    const workout = await Workout.findById(workoutId);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    // FIX: Convert both to String before comparing
    if (workout.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You can only update your own workouts' });
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
      workoutId,
      { status: 'completed' },
      { new: true }
    );

    return res.status(200).json({ 
      message: 'Workout status updated successfully',
      updatedWorkout 
    });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};
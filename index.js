require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require('./routes/user.routes');
const workoutRoutes = require('./routes/workout.routes');

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGODB_STRING)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err));

app.use('/users', userRoutes);
app.use('/workouts', workoutRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
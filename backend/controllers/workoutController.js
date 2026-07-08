import Exercise from '../models/Exercise.js';
import User from '../models/User.js';

export const getExercises = async (req, res) => {
  try {
    const exercises = await Exercise.find({});
    res.json(exercises);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createExercise = async (req, res) => {
  const { title, category, difficulty, duration, sets, reps, description, imageUrl, caloriesBurned } = req.body;

  try {
    const exercise = new Exercise({
      title,
      category,
      difficulty,
      duration,
      sets,
      reps,
      description,
      imageUrl,
      caloriesBurned
    });

    const createdExercise = await exercise.save();
    res.status(201).json(createdExercise);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateExercise = async (req, res) => {
  const { title, category, difficulty, duration, sets, reps, description, imageUrl, caloriesBurned } = req.body;

  try {
    const exercise = await Exercise.findById(req.params.id);

    if (exercise) {
      exercise.title = title || exercise.title;
      exercise.category = category || exercise.category;
      exercise.difficulty = difficulty || exercise.difficulty;
      exercise.duration = duration !== undefined ? duration : exercise.duration;
      exercise.sets = sets !== undefined ? sets : exercise.sets;
      exercise.reps = reps || exercise.reps;
      exercise.description = description || exercise.description;
      exercise.imageUrl = imageUrl || exercise.imageUrl;
      exercise.caloriesBurned = caloriesBurned !== undefined ? caloriesBurned : exercise.caloriesBurned;

      const updatedExercise = await exercise.save();
      res.json(updatedExercise);
    } else {
      res.status(404).json({ message: 'Exercise not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteExercise = async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id);

    if (exercise) {
      await exercise.deleteOne();
      res.json({ message: 'Exercise removed' });
    } else {
      res.status(404).json({ message: 'Exercise not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignWorkoutsToUser = async (req, res) => {
  const { userId, workoutIds } = req.body;

  try {
    const user = await User.findById(userId);

    if (user) {
      user.fitnessPlan.workouts = workoutIds;
      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

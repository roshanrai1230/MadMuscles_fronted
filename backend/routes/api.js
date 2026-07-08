import express from 'express';
import { protect, admin } from '../middleware/auth.js';
import {
  registerUser,
  loginUser,
  getUserProfile,
  completePayment,
  getAllUsers
} from '../controllers/authController.js';
import {
  getQuizQuestions,
  createQuizQuestion,
  updateQuizQuestion,
  deleteQuizQuestion
} from '../controllers/quizController.js';
import {
  getExercises,
  createExercise,
  updateExercise,
  deleteExercise,
  assignWorkoutsToUser
} from '../controllers/workoutController.js';
import {
  getDiets,
  createDiet,
  updateDiet,
  deleteDiet,
  assignDietsToUser
} from '../controllers/dietController.js';

const router = express.Router();

// Auth routes
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.get('/auth/profile', protect, getUserProfile);
router.post('/auth/checkout', protect, completePayment);
router.get('/auth/users', protect, admin, getAllUsers);

// Quiz routes
router.get('/quiz', getQuizQuestions);
router.post('/quiz', protect, admin, createQuizQuestion);
router.put('/quiz/:id', protect, admin, updateQuizQuestion);
router.delete('/quiz/:id', protect, admin, deleteQuizQuestion);

// Workout routes
router.get('/workouts', getExercises);
router.post('/workouts', protect, admin, createExercise);
router.put('/workouts/:id', protect, admin, updateExercise);
router.delete('/workouts/:id', protect, admin, deleteExercise);
router.post('/workouts/assign', protect, admin, assignWorkoutsToUser);

// Diet routes
router.get('/diets', getDiets);
router.post('/diets', protect, admin, createDiet);
router.put('/diets/:id', protect, admin, updateDiet);
router.delete('/diets/:id', protect, admin, deleteDiet);
router.post('/diets/assign', protect, admin, assignDietsToUser);

export default router;

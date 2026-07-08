import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Exercise from '../models/Exercise.js';
import Diet from '../models/Diet.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretmadmuscleskey123!', {
    expiresIn: '30d',
  });
};

export const registerUser = async (req, res) => {
  const { name, email, password, quizResponses } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Determine target calories and BMI based on quiz responses
    let targetCalories = 2000;
    let weight = 70;
    let height = 175;

    if (quizResponses) {
      if (quizResponses.weight) weight = parseFloat(quizResponses.weight) || 70;
      if (quizResponses.height) height = parseFloat(quizResponses.height) || 175;
      
      const heightInMeters = height / 100;
      const bmi = weight / (heightInMeters * heightInMeters);

      const goal = quizResponses.goal || 'lose_weight';
      if (goal === 'lose_weight') {
        targetCalories = Math.round(weight * 24 - 500);
      } else if (goal === 'gain_muscle') {
        targetCalories = Math.round(weight * 30 + 400);
      } else {
        targetCalories = Math.round(weight * 26);
      }
    }

    // Find some sample exercises and diets to pre-populate the plan
    const exercises = await Exercise.find({});
    const diets = await Diet.find({});

    const selectedWorkouts = exercises.slice(0, 5).map(e => e._id);
    const selectedDiets = diets.slice(0, 4).map(d => d._id);

    const user = await User.create({
      name,
      email,
      password,
      quizResponses: quizResponses || {},
      fitnessPlan: {
        workouts: selectedWorkouts,
        diets: selectedDiets,
        targetCalories: targetCalories || 2000,
        bmi: parseFloat((weight / ((height/100)*(height/100))).toFixed(1)) || 22.5
      },
      status: 'pending_payment' // starts as pending_payment until simulated checkout
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        fitnessPlan: user.fitnessPlan,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        fitnessPlan: user.fitnessPlan,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('fitnessPlan.workouts')
      .populate('fitnessPlan.diets');

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const completePayment = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.status = 'active';
      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        status: updatedUser.status,
        fitnessPlan: updatedUser.fitnessPlan
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Complete payment error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'],
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
  },
  duration: {
    type: Number, // in seconds
    required: true,
  },
  sets: {
    type: Number,
    default: 3
  },
  reps: {
    type: String,
    default: '12-15'
  },
  description: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: ''
  },
  caloriesBurned: {
    type: Number, // estimated calories burned per set/duration
    default: 30
  }
}, {
  timestamps: true,
});

const Exercise = mongoose.model('Exercise', exerciseSchema);
export default Exercise;

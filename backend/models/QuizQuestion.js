import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
  value: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String, // lucide icon name or URL
    default: '',
  }
});

const quizQuestionSchema = new mongoose.Schema({
  step: {
    type: Number,
    required: true,
    unique: true,
  },
  questionText: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['single', 'multiple', 'input'],
    default: 'single',
  },
  options: [optionSchema],
  placeholder: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    default: 'general',
  }
}, {
  timestamps: true,
});

const QuizQuestion = mongoose.model('QuizQuestion', quizQuestionSchema);
export default QuizQuestion;

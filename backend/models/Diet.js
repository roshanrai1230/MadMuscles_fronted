import mongoose from 'mongoose';

const dietSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  mealType: {
    type: String,
    required: true,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
  },
  calories: {
    type: Number,
    required: true,
  },
  protein: {
    type: Number, // in grams
    required: true,
  },
  carbs: {
    type: Number, // in grams
    required: true,
  },
  fat: {
    type: Number, // in grams
    required: true,
  },
  ingredients: [{
    type: String,
    required: true
  }],
  instructions: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: ''
  }
}, {
  timestamps: true,
});

const Diet = mongoose.model('Diet', dietSchema);
export default Diet;

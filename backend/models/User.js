import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  quizResponses: {
    type: Map,
    of: String,
    default: {},
  },
  fitnessPlan: {
    workouts: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Exercise'
    }],
    diets: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Diet'
    }],
    targetCalories: {
      type: Number,
      default: 2000
    },
    bmi: {
      type: Number,
      default: 22.5
    }
  },
  status: {
    type: String,
    enum: ['pending_payment', 'active', 'expired'],
    default: 'pending_payment',
  }
}, {
  timestamps: true,
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;

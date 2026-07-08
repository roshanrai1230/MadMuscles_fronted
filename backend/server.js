import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

// Load models for seeding
import User from './models/User.js';
import Exercise from './models/Exercise.js';
import Diet from './models/Diet.js';
import QuizQuestion from './models/QuizQuestion.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('MadMuscles API is running...');
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/madmuscles';

// Seed initial data helper
const seedDatabase = async () => {
  try {
    // 1. Seed Admin User
    const adminExists = await User.findOne({ email: 'admin@madmuscles.com' });
    if (!adminExists) {
      await User.create({
        name: 'MadMuscles Admin',
        email: 'admin@madmuscles.com',
        password: 'adminpassword123',
        role: 'admin',
        status: 'active'
      });
      console.log('Seeded admin user: admin@madmuscles.com / adminpassword123');
    }

    // 2. Seed Quiz Questions
    const questionsCount = await QuizQuestion.countDocuments();
    if (questionsCount === 0) {
      const defaultQuestions = [
        {
          step: 1,
          questionText: 'Select your main fitness goal:',
          type: 'single',
          category: 'goal',
          options: [
            { value: 'lose_weight', label: 'Lose Weight', icon: 'Flame' },
            { value: 'gain_muscle', label: 'Gain Muscle', icon: 'Dumbbell' },
            { value: 'keep_fit', label: 'Get Shredded & Keep Fit', icon: 'Zap' }
          ]
        },
        {
          step: 2,
          questionText: 'Choose your body type:',
          type: 'single',
          category: 'body_type',
          options: [
            { value: 'ectomorph', label: 'Ectomorph (Lean & Slim)', icon: 'Activity' },
            { value: 'mesomorph', label: 'Mesomorph (Athletic & Broad)', icon: 'Sparkles' },
            { value: 'endomorph', label: 'Endomorph (Solid & Stocky)', icon: 'Shield' }
          ]
        },
        {
          step: 3,
          questionText: 'Select your target areas:',
          type: 'multiple',
          category: 'target_areas',
          options: [
            { value: 'chest_arms', label: 'Chest & Arms', icon: 'Dumbbell' },
            { value: 'abs_core', label: 'Core & Abs', icon: 'Target' },
            { value: 'legs_glutes', label: 'Legs & Glutes', icon: 'Footprints' },
            { value: 'back_shoulders', label: 'Back & Shoulders', icon: 'Compass' }
          ]
        },
        {
          step: 4,
          questionText: 'Enter your weight (kg):',
          type: 'input',
          category: 'weight',
          placeholder: 'e.g., 75',
          options: []
        },
        {
          step: 5,
          questionText: 'Enter your height (cm):',
          type: 'input',
          category: 'height',
          placeholder: 'e.g., 180',
          options: []
        }
      ];

      await QuizQuestion.insertMany(defaultQuestions);
      console.log('Seeded default quiz questions!');
    }

    // 3. Seed Exercises
    const exerciseCount = await Exercise.countDocuments();
    if (exerciseCount === 0) {
      const defaultExercises = [
        {
          title: 'Diamond Push-Ups',
          category: 'Chest',
          difficulty: 'Intermediate',
          duration: 45,
          sets: 4,
          reps: '12-15 reps',
          description: 'Place your hands close together forming a diamond shape under your chest. Lower your body and push back up focusing on triceps and inner chest.',
          imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 35
        },
        {
          title: 'Bodyweight Squats',
          category: 'Legs',
          difficulty: 'Beginner',
          duration: 60,
          sets: 3,
          reps: '20 reps',
          description: 'Stand with feet shoulder-width apart. Sit back as if sitting in a chair, keeping chest up and knees behind toes. Return to standing.',
          imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 25
        },
        {
          title: 'Plank Hold',
          category: 'Core',
          difficulty: 'Beginner',
          duration: 60,
          sets: 3,
          reps: '60 seconds',
          description: 'Keep your body in a straight line from head to heels, resting on your forearms and toes. Keep your core tight and do not let hips sag.',
          imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 15
        },
        {
          title: 'Burpees',
          category: 'Cardio',
          difficulty: 'Advanced',
          duration: 45,
          sets: 4,
          reps: '15 reps',
          description: 'From standing, drop into a plank, do a push-up, jump back to a squat, and perform an explosive jump upward reaching hands high.',
          imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 50
        },
        {
          title: 'Dumbbell Shoulder Press',
          category: 'Shoulders',
          difficulty: 'Intermediate',
          duration: 50,
          sets: 4,
          reps: '10-12 reps',
          description: 'Sit on a bench, hold dumbbells at shoulder height, and press them upward until arms are fully extended. Lower slowly.',
          imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 30
        },
        {
          title: 'Pull-Ups',
          category: 'Back',
          difficulty: 'Advanced',
          duration: 40,
          sets: 4,
          reps: '8-10 reps',
          description: 'Hang from a bar with a wide grip, pull yourself upward until your chin clears the bar, then lower yourself slowly with control.',
          imageUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80',
          caloriesBurned: 40
        }
      ];

      await Exercise.insertMany(defaultExercises);
      console.log('Seeded default exercises!');
    }

    // 4. Seed Diets
    const dietCount = await Diet.countDocuments();
    if (dietCount === 0) {
      const defaultDiets = [
        {
          title: 'Avocado Toast with Poached Eggs',
          mealType: 'Breakfast',
          calories: 420,
          protein: 18,
          carbs: 32,
          fat: 22,
          ingredients: ['2 slices whole grain bread', '1/2 medium avocado', '2 large eggs', 'Salt & red pepper flakes'],
          instructions: 'Toast the bread. Mash the avocado and spread it on the toast. Poach the eggs in boiling water for 3 minutes, place them on top of the avocado, and season with salt and pepper.',
          imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80'
        },
        {
          title: 'Grilled Salmon with Quinoa & Asparagus',
          mealType: 'Lunch',
          calories: 580,
          protein: 42,
          carbs: 45,
          fat: 18,
          ingredients: ['150g salmon fillet', '1/2 cup uncooked quinoa', '6 asparagus spears', '1 tbsp olive oil', 'Lemon juice'],
          instructions: 'Cook quinoa. Brush salmon and asparagus with olive oil and grill. Serve salmon over quinoa with asparagus and a squeeze of fresh lemon juice.',
          imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80'
        },
        {
          title: 'High Protein Chicken Stir-fry',
          mealType: 'Dinner',
          calories: 510,
          protein: 48,
          carbs: 35,
          fat: 12,
          ingredients: ['200g chicken breast', '1 cup mixed bell peppers & broccoli', '2 tbsp low sodium soy sauce', '1 tsp sesame oil', '1/2 cup brown rice'],
          instructions: 'Slice chicken breast and sauté in sesame oil. Add veggies and soy sauce. Serve hot over cooked brown rice.',
          imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80'
        },
        {
          title: 'Greek Yogurt with Mixed Berries & Almonds',
          mealType: 'Snack',
          calories: 250,
          protein: 20,
          carbs: 18,
          fat: 9,
          ingredients: ['200g plain non-fat Greek yogurt', '1/2 cup blueberries & raspberries', '10 raw almonds', '1 tsp honey'],
          instructions: 'Spoon yogurt into a bowl. Top with fresh berries and almonds. Drizzle honey over the top.',
          imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80'
        }
      ];

      await Diet.insertMany(defaultDiets);
      console.log('Seeded default meal plans!');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Successfully connected to MongoDB!');
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB database connection error:', err);
  });




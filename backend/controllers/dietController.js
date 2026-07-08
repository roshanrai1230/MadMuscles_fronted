import Diet from '../models/Diet.js';
import User from '../models/User.js';

export const getDiets = async (req, res) => {
  try {
    const diets = await Diet.find({});
    res.json(diets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createDiet = async (req, res) => {
  const { title, mealType, calories, protein, carbs, fat, ingredients, instructions, imageUrl } = req.body;

  try {
    const diet = new Diet({
      title,
      mealType,
      calories,
      protein,
      carbs,
      fat,
      ingredients,
      instructions,
      imageUrl
    });

    const createdDiet = await diet.save();
    res.status(201).json(createdDiet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateDiet = async (req, res) => {
  const { title, mealType, calories, protein, carbs, fat, ingredients, instructions, imageUrl } = req.body;

  try {
    const diet = await Diet.findById(req.params.id);

    if (diet) {
      diet.title = title || diet.title;
      diet.mealType = mealType || diet.mealType;
      diet.calories = calories !== undefined ? calories : diet.calories;
      diet.protein = protein !== undefined ? protein : diet.protein;
      diet.carbs = carbs !== undefined ? carbs : diet.carbs;
      diet.fat = fat !== undefined ? fat : diet.fat;
      diet.ingredients = ingredients || diet.ingredients;
      diet.instructions = instructions || diet.instructions;
      diet.imageUrl = imageUrl || diet.imageUrl;

      const updatedDiet = await diet.save();
      res.json(updatedDiet);
    } else {
      res.status(404).json({ message: 'Diet recipe not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteDiet = async (req, res) => {
  try {
    const diet = await Diet.findById(req.params.id);

    if (diet) {
      await diet.deleteOne();
      res.json({ message: 'Diet recipe removed' });
    } else {
      res.status(404).json({ message: 'Diet recipe not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignDietsToUser = async (req, res) => {
  const { userId, dietIds } = req.body;

  try {
    const user = await User.findById(userId);

    if (user) {
      user.fitnessPlan.diets = dietIds;
      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

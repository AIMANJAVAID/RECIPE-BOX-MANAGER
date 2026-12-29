const MealPlan = require('../models/MealPlan');
const Recipe = require('../models/Recipe');
const asyncHandler = require('../utils/asyncHandler');

const getMealPlans = asyncHandler(async (req, res) => {
  const filter = { userId: req.user._id };

  if (req.query.from || req.query.to) {
    filter.date = {};
    if (req.query.from) filter.date.$gte = new Date(req.query.from);
    if (req.query.to) {
      const end = new Date(req.query.to);
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
    }
  }

  const mealPlans = await MealPlan.find(filter)
    .populate({
      path: 'recipeId',
      select: 'title image preparationTime cookingTime difficulty servings',
    })
    .sort({ date: 1, mealType: 1 });

  res.json({ success: true, mealPlans });
});

const createMealPlan = asyncHandler(async (req, res) => {
  const { date, mealType, recipeId, notes } = req.body;

  if (!date || !mealType || !recipeId) {
    const error = new Error('date, mealType, and recipeId are required');
    error.statusCode = 400;
    throw error;
  }

  if (!['breakfast', 'lunch', 'dinner'].includes(mealType)) {
    const error = new Error('mealType must be breakfast, lunch, or dinner');
    error.statusCode = 400;
    throw error;
  }

  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  const mealPlan = await MealPlan.create({
    userId: req.user._id,
    date: new Date(date),
    mealType,
    recipeId,
    notes: notes || '',
  });

  const populated = await MealPlan.findById(mealPlan._id).populate(
    'recipeId',
    'title image preparationTime cookingTime difficulty servings'
  );

  res.status(201).json({ success: true, mealPlan: populated });
});

const updateMealPlan = asyncHandler(async (req, res) => {
  const mealPlan = await MealPlan.findById(req.params.id);
  if (!mealPlan) {
    const error = new Error('Meal plan not found');
    error.statusCode = 404;
    throw error;
  }

  if (String(mealPlan.userId) !== String(req.user._id)) {
    const error = new Error('Not authorized');
    error.statusCode = 403;
    throw error;
  }

  if (req.body.date !== undefined) mealPlan.date = new Date(req.body.date);
  if (req.body.mealType !== undefined) {
    if (!['breakfast', 'lunch', 'dinner'].includes(req.body.mealType)) {
      const error = new Error('Invalid mealType');
      error.statusCode = 400;
      throw error;
    }
    mealPlan.mealType = req.body.mealType;
  }
  if (req.body.recipeId !== undefined) {
    const recipe = await Recipe.findById(req.body.recipeId);
    if (!recipe) {
      const error = new Error('Recipe not found');
      error.statusCode = 404;
      throw error;
    }
    mealPlan.recipeId = req.body.recipeId;
  }
  if (req.body.notes !== undefined) mealPlan.notes = req.body.notes;

  await mealPlan.save();
  const populated = await MealPlan.findById(mealPlan._id).populate(
    'recipeId',
    'title image preparationTime cookingTime difficulty servings'
  );

  res.json({ success: true, mealPlan: populated });
});

const deleteMealPlan = asyncHandler(async (req, res) => {
  const mealPlan = await MealPlan.findById(req.params.id);
  if (!mealPlan) {
    const error = new Error('Meal plan not found');
    error.statusCode = 404;
    throw error;
  }

  if (String(mealPlan.userId) !== String(req.user._id)) {
    const error = new Error('Not authorized');
    error.statusCode = 403;
    throw error;
  }

  await mealPlan.deleteOne();
  res.json({ success: true, message: 'Meal plan removed' });
});

module.exports = {
  getMealPlans,
  createMealPlan,
  updateMealPlan,
  deleteMealPlan,
};

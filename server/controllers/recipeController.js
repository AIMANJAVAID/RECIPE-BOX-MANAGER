const Recipe = require('../models/Recipe');
const Favorite = require('../models/Favorite');
const asyncHandler = require('../utils/asyncHandler');
const { uploadImageBuffer } = require('../services/cloudinaryService');

const parseJsonField = (value, fallback) => {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const buildRecipeQuery = (req) => {
  const {
    q,
    category,
    ingredient,
    maxPrepTime,
    difficulty,
    foodType,
    mine,
    visibility,
  } = req.query;

  const filter = {};

  if (mine === 'true' && req.user) {
    filter.userId = req.user._id;
  } else if (req.user) {
    filter.$or = [{ visibility: 'public' }, { userId: req.user._id }];
  } else {
    filter.visibility = 'public';
  }

  if (q) {
    filter.$text = { $search: q };
  }

  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;
  if (maxPrepTime) filter.preparationTime = { $lte: Number(maxPrepTime) };
  if (foodType) filter.tags = foodType;
  if (ingredient) {
    filter['ingredients.name'] = { $regex: ingredient, $options: 'i' };
  }
  if (visibility && req.user && mine === 'true') {
    filter.visibility = visibility;
  }

  return filter;
};

const getRecipes = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = buildRecipeQuery(req);
  const [recipes, total] = await Promise.all([
    Recipe.find(filter)
      .populate('category', 'name slug')
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Recipe.countDocuments(filter),
  ]);

  res.json({
    success: true,
    recipes,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
  });
});

const getRecipeById = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id)
    .populate('category', 'name slug')
    .populate('userId', 'name');

  if (!recipe) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  const isOwner = req.user && String(recipe.userId._id || recipe.userId) === String(req.user._id);
  if (recipe.visibility === 'private' && !isOwner) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  let isFavorite = false;
  if (req.user) {
    const fav = await Favorite.findOne({ userId: req.user._id, recipeId: recipe._id });
    isFavorite = Boolean(fav);
  }

  res.json({ success: true, recipe, isFavorite });
});

const createRecipe = asyncHandler(async (req, res) => {
  const data = {
    title: req.body.title,
    description: req.body.description || '',
    preparationTime: Number(req.body.preparationTime) || 0,
    cookingTime: Number(req.body.cookingTime) || 0,
    servings: Number(req.body.servings) || 2,
    difficulty: req.body.difficulty || 'easy',
    category: req.body.category || null,
    tags: parseJsonField(req.body.tags, []),
    ingredients: parseJsonField(req.body.ingredients, []),
    instructions: parseJsonField(req.body.instructions, []),
    visibility: req.body.visibility || 'public',
    userId: req.user._id,
  };

  if (req.file) {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      const error = new Error(
        'Image upload requires Cloudinary. Remove the image or configure CLOUDINARY_* in .env'
      );
      error.statusCode = 400;
      throw error;
    }
    const result = await uploadImageBuffer(req.file.buffer, 'recipebox/recipes');
    data.image = result.secure_url;
  }

  const recipe = await Recipe.create(data);
  const populated = await Recipe.findById(recipe._id)
    .populate('category', 'name slug')
    .populate('userId', 'name');

  res.status(201).json({ success: true, recipe: populated });
});

const updateRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  if (String(recipe.userId) !== String(req.user._id)) {
    const error = new Error('Not authorized to edit this recipe');
    error.statusCode = 403;
    throw error;
  }

  const fields = [
    'title',
    'description',
    'difficulty',
    'visibility',
    'category',
  ];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) recipe[field] = req.body[field];
  });

  if (req.body.preparationTime !== undefined) {
    recipe.preparationTime = Number(req.body.preparationTime) || 0;
  }
  if (req.body.cookingTime !== undefined) {
    recipe.cookingTime = Number(req.body.cookingTime) || 0;
  }
  if (req.body.servings !== undefined) {
    recipe.servings = Number(req.body.servings) || 2;
  }
  if (req.body.tags !== undefined) recipe.tags = parseJsonField(req.body.tags, []);
  if (req.body.ingredients !== undefined) {
    recipe.ingredients = parseJsonField(req.body.ingredients, []);
  }
  if (req.body.instructions !== undefined) {
    recipe.instructions = parseJsonField(req.body.instructions, []);
  }

  if (req.file) {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      const error = new Error(
        'Image upload requires Cloudinary. Remove the image or configure CLOUDINARY_* in .env'
      );
      error.statusCode = 400;
      throw error;
    }
    const result = await uploadImageBuffer(req.file.buffer, 'recipebox/recipes');
    recipe.image = result.secure_url;
  }

  await recipe.save();
  const populated = await Recipe.findById(recipe._id)
    .populate('category', 'name slug')
    .populate('userId', 'name');

  res.json({ success: true, recipe: populated });
});

const deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  if (String(recipe.userId) !== String(req.user._id)) {
    const error = new Error('Not authorized to delete this recipe');
    error.statusCode = 403;
    throw error;
  }

  await Favorite.deleteMany({ recipeId: recipe._id });
  await recipe.deleteOne();

  res.json({ success: true, message: 'Recipe deleted' });
});

module.exports = {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};

const Favorite = require('../models/Favorite');
const Recipe = require('../models/Recipe');
const asyncHandler = require('../utils/asyncHandler');

const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ userId: req.user._id })
    .populate({
      path: 'recipeId',
      populate: { path: 'category', select: 'name slug' },
    })
    .sort({ createdAt: -1 });

  const recipes = favorites
    .filter((f) => f.recipeId)
    .map((f) => ({ ...f.recipeId.toObject(), favoritedAt: f.createdAt }));

  res.json({ success: true, recipes });
});

const addFavorite = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.recipeId);
  if (!recipe) {
    const error = new Error('Recipe not found');
    error.statusCode = 404;
    throw error;
  }

  const existing = await Favorite.findOne({
    userId: req.user._id,
    recipeId: recipe._id,
  });

  if (existing) {
    return res.json({ success: true, message: 'Already favorited' });
  }

  await Favorite.create({ userId: req.user._id, recipeId: recipe._id });
  res.status(201).json({ success: true, message: 'Added to favorites' });
});

const removeFavorite = asyncHandler(async (req, res) => {
  await Favorite.findOneAndDelete({
    userId: req.user._id,
    recipeId: req.params.recipeId,
  });
  res.json({ success: true, message: 'Removed from favorites' });
});

module.exports = { getFavorites, addFavorite, removeFavorite };

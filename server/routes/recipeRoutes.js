const express = require('express');
const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');
const { protect, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { recipeRules } = require('../validators/recipeValidators');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', optionalAuth, getRecipes);
router.get('/:id', optionalAuth, getRecipeById);
router.post('/', protect, upload.single('image'), recipeRules, validate, createRecipe);
router.put('/:id', protect, upload.single('image'), updateRecipe);
router.delete('/:id', protect, deleteRecipe);

module.exports = router;

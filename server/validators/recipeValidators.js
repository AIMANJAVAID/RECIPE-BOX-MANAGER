const { body } = require('express-validator');

const recipeRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isLength({ max: 2000 }),
  body('preparationTime').optional().isInt({ min: 0 }),
  body('cookingTime').optional().isInt({ min: 0 }),
  body('servings').optional().isInt({ min: 1 }),
  body('difficulty').optional().isIn(['easy', 'medium', 'hard']),
  body('visibility').optional().isIn(['private', 'public']),
];

module.exports = { recipeRules };

const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    quantity: { type: String, default: '' },
    unit: { type: String, default: '' },
    category: { type: String, default: 'Other' },
  },
  { _id: false }
);

const instructionSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    image: {
      type: String,
      default: '',
    },
    ingredients: {
      type: [ingredientSchema],
      default: [],
    },
    instructions: {
      type: [instructionSchema],
      default: [],
    },
    preparationTime: {
      type: Number,
      default: 0,
      min: 0,
    },
    cookingTime: {
      type: Number,
      default: 0,
      min: 0,
    },
    servings: {
      type: Number,
      default: 2,
      min: 1,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'easy',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
    },
    tags: {
      type: [String],
      default: [],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    visibility: {
      type: String,
      enum: ['private', 'public'],
      default: 'public',
    },
  },
  { timestamps: true }
);

recipeSchema.index({ title: 'text', description: 'text', tags: 'text' });
recipeSchema.index({ category: 1 });
recipeSchema.index({ tags: 1 });
recipeSchema.index({ difficulty: 1 });
recipeSchema.index({ preparationTime: 1 });

recipeSchema.virtual('totalTime').get(function totalTime() {
  return (this.preparationTime || 0) + (this.cookingTime || 0);
});

recipeSchema.set('toJSON', { virtuals: true });
recipeSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Recipe', recipeSchema);

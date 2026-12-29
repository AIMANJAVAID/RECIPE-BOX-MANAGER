const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Category = require('../models/Category');
const Recipe = require('../models/Recipe');

const categories = [
  { name: 'Pakistani Food', slug: 'pakistani-food', description: 'Classic desi dishes from across Pakistan' },
  { name: 'Desi Breakfast', slug: 'desi-breakfast', description: 'Morning favorites like paratha and omelette' },
  { name: 'Lunch and Dinner', slug: 'lunch-and-dinner', description: 'Hearty meals for the main parts of your day' },
  { name: 'Fast Food', slug: 'fast-food', description: 'Burgers, wraps, and quick comfort food' },
  { name: 'Snacks', slug: 'snacks', description: 'Chaat, pakoras, and tea-time bites' },
  { name: 'Desserts', slug: 'desserts', description: 'Sweet treats from kheer to gulab jamun' },
  { name: 'Healthy Meals', slug: 'healthy-meals', description: 'Lighter plates with better balance' },
  { name: 'Quick Recipes', slug: 'quick-recipes', description: 'Ready in 30 minutes or less' },
  { name: 'Budget-Friendly Meals', slug: 'budget-friendly-meals', description: 'Affordable cooking with local ingredients' },
];

const bootstrapData = async ({ includeDemo = false } = {}) => {
  for (const cat of categories) {
    await Category.findOneAndUpdate({ slug: cat.slug }, cat, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }

  if (!includeDemo) return;

  let user = await User.findOne({ email: 'demo@recipebox.app' });
  if (!user) {
    user = await User.create({
      name: 'Demo Cook',
      email: 'demo@recipebox.app',
      passwordHash: await bcrypt.hash('demo1234', 12),
      preferredLanguage: 'en',
    });
  }

  const pakistani = await Category.findOne({ slug: 'pakistani-food' });
  const breakfast = await Category.findOne({ slug: 'desi-breakfast' });
  const quick = await Category.findOne({ slug: 'quick-recipes' });

  const demos = [
    {
      title: 'Chicken Karahi',
      description: 'A classic Pakistani wok-style curry with tomatoes, ginger, and green chillies.',
      preparationTime: 20,
      cookingTime: 35,
      servings: 4,
      difficulty: 'medium',
      category: pakistani?._id,
      tags: ['chicken', 'spicy', 'dinner'],
      ingredients: [
        { name: 'Chicken', quantity: '1', unit: 'kg', category: 'Meat' },
        { name: 'Tomatoes', quantity: '4', unit: 'pcs', category: 'Produce' },
        { name: 'Ginger garlic paste', quantity: '2', unit: 'tbsp', category: 'Pantry' },
        { name: 'Green chillies', quantity: '4', unit: 'pcs', category: 'Produce' },
        { name: 'Oil', quantity: '1/2', unit: 'cup', category: 'Pantry' },
      ],
      instructions: [
        { stepNumber: 1, text: 'Heat oil in a karahi and lightly fry the chicken until sealed.' },
        { stepNumber: 2, text: 'Add ginger garlic paste and cook until the raw smell goes.' },
        { stepNumber: 3, text: 'Add chopped tomatoes, salt, and spices; cook until oil separates.' },
        { stepNumber: 4, text: 'Finish with green chillies and ginger julienne. Serve with naan.' },
      ],
    },
    {
      title: 'Aloo Paratha',
      description: 'Flaky whole-wheat flatbread stuffed with spiced potato — perfect desi breakfast.',
      preparationTime: 25,
      cookingTime: 20,
      servings: 4,
      difficulty: 'easy',
      category: breakfast?._id,
      tags: ['breakfast', 'vegetarian', 'budget'],
      ingredients: [
        { name: 'Wheat flour', quantity: '2', unit: 'cups', category: 'Pantry' },
        { name: 'Boiled potatoes', quantity: '3', unit: 'pcs', category: 'Produce' },
        { name: 'Cumin powder', quantity: '1', unit: 'tsp', category: 'Spices' },
        { name: 'Green chilli', quantity: '1', unit: 'pc', category: 'Produce' },
        { name: 'Ghee or oil', quantity: 'as needed', unit: '', category: 'Pantry' },
      ],
      instructions: [
        { stepNumber: 1, text: 'Knead a soft dough and rest for 15 minutes.' },
        { stepNumber: 2, text: 'Mash potatoes with spices, chilli, and salt.' },
        { stepNumber: 3, text: 'Stuff dough balls, roll gently, and cook on a tawa with ghee.' },
      ],
    },
    {
      title: 'Masala Omelette',
      description: 'Quick protein-rich omelette with onion, tomato, and coriander.',
      preparationTime: 5,
      cookingTime: 7,
      servings: 1,
      difficulty: 'easy',
      category: quick?._id,
      tags: ['breakfast', 'quick', 'eggs'],
      ingredients: [
        { name: 'Eggs', quantity: '2', unit: 'pcs', category: 'Dairy' },
        { name: 'Onion', quantity: '1/4', unit: 'pc', category: 'Produce' },
        { name: 'Tomato', quantity: '1/2', unit: 'pc', category: 'Produce' },
        { name: 'Coriander', quantity: '1', unit: 'tbsp', category: 'Produce' },
      ],
      instructions: [
        { stepNumber: 1, text: 'Beat eggs with salt and chopped vegetables.' },
        { stepNumber: 2, text: 'Pour into a greased pan and cook until set. Fold and serve.' },
      ],
    },
  ];

  for (const recipe of demos) {
    const existing = await Recipe.findOne({ title: recipe.title, userId: user._id });
    if (!existing) {
      await Recipe.create({
        ...recipe,
        userId: user._id,
        visibility: 'public',
        image: '',
      });
    }
  }

  console.log('Demo user: demo@recipebox.app / demo1234');
};

module.exports = bootstrapData;

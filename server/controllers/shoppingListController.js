const ShoppingList = require('../models/ShoppingList');
const Recipe = require('../models/Recipe');
const asyncHandler = require('../utils/asyncHandler');

const getShoppingLists = asyncHandler(async (req, res) => {
  const lists = await ShoppingList.find({ userId: req.user._id }).sort({
    updatedAt: -1,
  });
  res.json({ success: true, lists });
});

const getShoppingListById = asyncHandler(async (req, res) => {
  const list = await ShoppingList.findById(req.params.id);
  if (!list || String(list.userId) !== String(req.user._id)) {
    const error = new Error('Shopping list not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, list });
});

const createShoppingList = asyncHandler(async (req, res) => {
  const { name, items } = req.body;
  if (!name || !name.trim()) {
    const error = new Error('List name is required');
    error.statusCode = 400;
    throw error;
  }

  const list = await ShoppingList.create({
    userId: req.user._id,
    name: name.trim(),
    items: items || [],
  });

  res.status(201).json({ success: true, list });
});

const createFromRecipes = asyncHandler(async (req, res) => {
  const { recipeIds, listId, name } = req.body;

  if (!Array.isArray(recipeIds) || recipeIds.length === 0) {
    const error = new Error('recipeIds array is required');
    error.statusCode = 400;
    throw error;
  }

  const recipes = await Recipe.find({ _id: { $in: recipeIds } });
  const newItems = [];

  recipes.forEach((recipe) => {
    recipe.ingredients.forEach((ing) => {
      newItems.push({
        name: ing.name,
        quantity: ing.quantity || '',
        unit: ing.unit || '',
        category: ing.category || 'Other',
        purchased: false,
        recipeId: recipe._id,
      });
    });
  });

  let list;
  if (listId) {
    list = await ShoppingList.findById(listId);
    if (!list || String(list.userId) !== String(req.user._id)) {
      const error = new Error('Shopping list not found');
      error.statusCode = 404;
      throw error;
    }
    list.items.push(...newItems);
    await list.save();
  } else {
    list = await ShoppingList.create({
      userId: req.user._id,
      name: name || `Shopping list — ${new Date().toLocaleDateString()}`,
      items: newItems,
    });
  }

  res.status(201).json({ success: true, list });
});

const updateShoppingList = asyncHandler(async (req, res) => {
  const list = await ShoppingList.findById(req.params.id);
  if (!list || String(list.userId) !== String(req.user._id)) {
    const error = new Error('Shopping list not found');
    error.statusCode = 404;
    throw error;
  }

  if (req.body.name !== undefined) list.name = req.body.name.trim();
  if (req.body.items !== undefined) list.items = req.body.items;

  await list.save();
  res.json({ success: true, list });
});

const toggleItem = asyncHandler(async (req, res) => {
  const list = await ShoppingList.findById(req.params.id);
  if (!list || String(list.userId) !== String(req.user._id)) {
    const error = new Error('Shopping list not found');
    error.statusCode = 404;
    throw error;
  }

  const item = list.items.id(req.params.itemId);
  if (!item) {
    const error = new Error('Item not found');
    error.statusCode = 404;
    throw error;
  }

  if (req.body.purchased !== undefined) {
    item.purchased = Boolean(req.body.purchased);
  } else {
    item.purchased = !item.purchased;
  }

  await list.save();
  res.json({ success: true, list });
});

const deleteShoppingList = asyncHandler(async (req, res) => {
  const list = await ShoppingList.findById(req.params.id);
  if (!list || String(list.userId) !== String(req.user._id)) {
    const error = new Error('Shopping list not found');
    error.statusCode = 404;
    throw error;
  }

  await list.deleteOne();
  res.json({ success: true, message: 'Shopping list deleted' });
});

module.exports = {
  getShoppingLists,
  getShoppingListById,
  createShoppingList,
  createFromRecipes,
  updateShoppingList,
  toggleItem,
  deleteShoppingList,
};

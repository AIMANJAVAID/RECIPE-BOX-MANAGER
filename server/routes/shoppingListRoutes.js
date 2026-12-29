const express = require('express');
const {
  getShoppingLists,
  getShoppingListById,
  createShoppingList,
  createFromRecipes,
  updateShoppingList,
  toggleItem,
  deleteShoppingList,
} = require('../controllers/shoppingListController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/', getShoppingLists);
router.post('/from-recipes', createFromRecipes);
router.post('/', createShoppingList);
router.get('/:id', getShoppingListById);
router.put('/:id', updateShoppingList);
router.patch('/:id/items/:itemId', toggleItem);
router.delete('/:id', deleteShoppingList);

module.exports = router;

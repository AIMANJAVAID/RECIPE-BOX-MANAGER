const express = require('express');
const {
  getMealPlans,
  createMealPlan,
  updateMealPlan,
  deleteMealPlan,
} = require('../controllers/mealPlanController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/', getMealPlans);
router.post('/', createMealPlan);
router.put('/:id', updateMealPlan);
router.delete('/:id', deleteMealPlan);

module.exports = router;

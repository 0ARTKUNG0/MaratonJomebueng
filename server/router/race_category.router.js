const express = require('express');
const router = express.Router();
const RaceCategoryController = require('../controllers/race_category.controller');

// GET all race categories
router.get('/', RaceCategoryController.getAllRaceCategories);

// POST create race category
router.post('/', RaceCategoryController.createRaceCategory);

// GET specific race category
router.get('/:id', RaceCategoryController.getRaceCategoryById);

// PUT update race category
router.put('/:id', RaceCategoryController.updateRaceCategory);

// DELETE race category
router.delete('/:id', RaceCategoryController.deleteRaceCategory);

module.exports = router;

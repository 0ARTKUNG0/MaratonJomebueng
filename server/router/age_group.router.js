const express = require('express');
const router = express.Router();
const AgeGroupController = require('../controllers/age_group.controller');

// GET all age groups
router.get('/', AgeGroupController.getAllAgeGroups);

// POST create age group
router.post('/', AgeGroupController.createAgeGroup);

// GET specific age group
router.get('/:id', AgeGroupController.getAgeGroupById);

// PUT update age group
router.put('/:id', AgeGroupController.updateAgeGroup);

// DELETE age group
router.delete('/:id', AgeGroupController.deleteAgeGroup);

module.exports = router;

const express = require('express');
const router = express.Router();
const RegistrationController = require('../controllers/registration.controller');

// POST create registration
router.post('/', RegistrationController.createRegistration);

// GET all registrations
router.get('/', RegistrationController.getAllRegistrations);

// GET specific registration
router.get('/:id', RegistrationController.getRegistrationById);

module.exports = router;

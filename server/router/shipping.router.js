const express = require('express');
const router = express.Router();
const ShippingController = require('../controllers/shipping_option.controller');

// GET all shipping options
router.get('/', ShippingController.getAllShippingOptions);

// POST create shipping option
router.post('/', ShippingController.createShippingOption);

// GET specific shipping option
router.get('/:id', ShippingController.getShippingOptionById);

module.exports = router;

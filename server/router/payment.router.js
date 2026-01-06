const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/payment.controller');

// POST create payment
router.post('/', PaymentController.createPayment);

// GET all payments
router.get('/', PaymentController.getAllPayments);

// PUT update payment status
router.put('/:id/status', PaymentController.updatePaymentStatus);

module.exports = router;

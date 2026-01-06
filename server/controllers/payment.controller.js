const PaymentModel = require('../models/payment');
const RegistrationModel = require('../models/registeration');

exports.createPayment = async (req, res) => {
    try {
        const { reg_id, total_amount, payment_method, status } = req.body;

        if (!reg_id || !total_amount || !payment_method) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const registration = await RegistrationModel.findById(reg_id);
        if (!registration) {
            return res.status(404).json({ message: 'Registration not found' });
        }

        const newPayment = await PaymentModel.create({
            reg_id,
            total_amount,
            payment_method,
            status: status || 'Pending',
            payment_time: new Date()
        });

        if (newPayment.status === 'Success') {
            registration.status = 'Paid';
            await registration.save();
        }

        res.status(201).json(newPayment);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error creating payment' });
    }
};

exports.getAllPayments = async (req, res) => {
    try {
        const payments = await PaymentModel.find().populate('reg_id');
        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching payments' });
    }
};

exports.updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const payment = await PaymentModel.findByIdAndUpdate(
            id, 
            { status }, 
            { new: true }
        );

        if (!payment) {
            return res.status(404).json({ message: 'Payment not found' });
        }

        if (status === 'Success') {
            const registration = await RegistrationModel.findById(payment.reg_id);
            if (registration) {
                registration.status = 'Paid';
                await registration.save();
            }
        }

        res.status(200).json(payment);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error updating payment status' });
    }
};

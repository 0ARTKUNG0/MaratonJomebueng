const RegistrationModel = require('../models/registeration');
const RunnerModel = require('../models/runner');
const ShippingOptionModel = require('../models/shipping_option');

exports.createRegistration = async (req, res) => {
    try {
        const { runner_id, shipping_id, category_id, price_id, shirt_size, bib_number } = req.body; 

        if (!runner_id || !shipping_id || !category_id || !price_id || !shirt_size) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const runner = await RunnerModel.findById(runner_id);
        if (!runner) {
            return res.status(404).json({ message: 'Runner not found' });
        }

        const shipping = await ShippingOptionModel.findById(shipping_id);
        if (!shipping) {
            return res.status(404).json({ message: 'Shipping option not found' });
        }

        const newRegistration = await RegistrationModel.create({
            runner_id,
            shipping_id,
            category_id,
            price_id,
            shirt_size,
            bib_number,
            status: 'Pending'
        });

        res.status(201).json(newRegistration);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error creating registration' });
    }
};

exports.getAllRegistrations = async (req, res) => {
    try {
        const registrations = await RegistrationModel.find()
            .populate('runner_id')
            .populate('shipping_id');
        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching registrations' });
    }
};

exports.getRegistrationById = async (req, res) => {
    try {
        const { id } = req.params;
        const registration = await RegistrationModel.findById(id)
            .populate('runner_id')
            .populate('shipping_id');
        
        if (!registration) {
            return res.status(404).json({ message: 'Registration not found' });
        }
        res.status(200).json(registration);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching registration' });
    }
};

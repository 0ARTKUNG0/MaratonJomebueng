const ShippingOptionModel = require('../models/shipping_option');

exports.getAllShippingOptions = async (req, res) => {
    try {
        const options = await ShippingOptionModel.find();
        res.status(200).json(options);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching shipping options' });
    }
};

exports.createShippingOption = async (req, res) => {
    try {
        const { type, cost, detail } = req.body;
        if (!type || cost === undefined || !detail) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const newOption = await ShippingOptionModel.create({
            type,
            cost,
            detail
        });
        res.status(201).json(newOption);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error creating shipping option' });
    }
};

exports.getShippingOptionById = async (req, res) => {
    try {
        const { id } = req.params;
        const option = await ShippingOptionModel.findById(id);
        if (!option) {
            return res.status(404).json({ message: 'Shipping option not found' });
        }
        res.status(200).json(option);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching shipping option' });
    }
};

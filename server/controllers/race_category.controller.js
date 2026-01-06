const RaceCategoryModel = require('../models/race_category');

exports.getAllRaceCategories = async (req, res) => {
    try {
        const categories = await RaceCategoryModel.find();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching race categories' });
    }
};

exports.createRaceCategory = async (req, res) => {
    try {
        const { name, distance_km, start_time, time_limit, giveaway_type } = req.body;
        if (!name || !distance_km || !start_time || !time_limit || !giveaway_type) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const newCategory = await RaceCategoryModel.create({
            name,
            distance_km,
            start_time,
            time_limit,
            giveaway_type
        });
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error creating race category' });
    }
};

exports.getRaceCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        constcategory = await RaceCategoryModel.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Race category not found' });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching race category' });
    }
};

exports.updateRaceCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedCategory = await RaceCategoryModel.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedCategory) {
            return res.status(404).json({ message: 'Race category not found' });
        }
        res.status(200).json(updatedCategory);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error updating race category' });
    }
};

exports.deleteRaceCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCategory = await RaceCategoryModel.findByIdAndDelete(id);
        if (!deletedCategory) {
            return res.status(404).json({ message: 'Race category not found' });
        }
        res.status(200).json({ message: 'Race category deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error deleting race category' });
    }
};

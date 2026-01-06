const AgeGroupModel = require('../models/age_group');

exports.getAllAgeGroups = async (req, res) => {
    try {
        const ageGroups = await AgeGroupModel.find().populate('category_id');
        res.status(200).json(ageGroups);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching age groups' });
    }
};

exports.createAgeGroup = async (req, res) => {
    try {
        const { category_id, gender, min_age, max_age, label } = req.body;
        if (!category_id || !gender || min_age === undefined || max_age === undefined || !label) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const newAgeGroup = await AgeGroupModel.create({
            category_id,
            gender,
            min_age,
            max_age,
            label
        });
        res.status(201).json(newAgeGroup);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error creating age group' });
    }
};

exports.getAgeGroupById = async (req, res) => {
    try {
        const { id } = req.params;
        const ageGroup = await AgeGroupModel.findById(id).populate('category_id');
        if (!ageGroup) {
            return res.status(404).json({ message: 'Age group not found' });
        }
        res.status(200).json(ageGroup);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error fetching age group' });
    }
};

exports.updateAgeGroup = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedAgeGroup = await AgeGroupModel.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedAgeGroup) {
            return res.status(404).json({ message: 'Age group not found' });
        }
        res.status(200).json(updatedAgeGroup);
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error updating age group' });
    }
};

exports.deleteAgeGroup = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedAgeGroup = await AgeGroupModel.findByIdAndDelete(id);
        if (!deletedAgeGroup) {
            return res.status(404).json({ message: 'Age group not found' });
        }
        res.status(200).json({ message: 'Age group deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error deleting age group' });
    }
};

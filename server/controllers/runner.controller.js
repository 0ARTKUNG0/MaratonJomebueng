const RunnerModel = require('../models/runner');

exports.registerRunner = async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth, gender, citizenId, phoneNumber, email, address } = req.body;
        if (!firstName || !lastName || !dateOfBirth || !gender || !citizenId || !phoneNumber || !email || !address) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const existingRunner = await RunnerModel.findOne({ email });
        if (existingRunner) {
            return res.status(400).json({ message: 'Runner already exists' });
        }
        try {
            const newRunner = await RunnerModel.create({
                firstName,
                lastName,
                dateOfBirth,
                gender,
                citizenId,
                phoneNumber,
                email,
                address,
                is_disabled: false
            })
            await newRunner.save();
            res.status(201).json({ message: 'Runner registered successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message || 'Error processing request' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error processing request' });
    }
}
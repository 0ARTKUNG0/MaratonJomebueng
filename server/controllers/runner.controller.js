const bcrypt = require('bcrypt');
const RunnerModel = require('../models/runner');
const jwt = require('jsonwebtoken');
const salt = bcrypt.genSaltSync(10);
require('dotenv').config();
const secret = process.env.SECRET;

exports.registerRunner = async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth, gender, citizenId, phoneNumber, email, password, address } = req.body;
        if (!firstName || !lastName || !dateOfBirth || !gender || !citizenId || !phoneNumber || !email || !password || !address) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const existingRunner = await RunnerModel.findOne({ email });
        if (existingRunner) {
            return res.status(400).json({ message: 'Runner already exists' });
        }
        try {
            const hashedPassword = bcrypt.hashSync(password, salt);
            const newRunner = await RunnerModel.create({
                firstName,
                lastName,
                dateOfBirth,
                gender,
                citizenId,
                phoneNumber,
                email,
                password: hashedPassword,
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

exports.loginRunner = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    try {
        const runnerDoc = await RunnerModel.findOne({ email });
        if (!runnerDoc) {
            return res.status(400).json({ message: 'Runner not found' });
        }
        const isPasswordMatch = bcrypt.compareSync(password, runnerDoc.password);
        if (!isPasswordMatch) {
            return res.status(400).json({ message: 'Invalid password' });
        }
        jwt.sign({ id: runnerDoc._id }, secret, (error, token) => {
            if (error) {
                return res.status(500).json({ message: 'Internal server error: Authentication failed!' });
            }
            res.send({ message: 'Login successful', id: runnerDoc._id, user: runnerDoc.firstName + ' ' + runnerDoc.lastName, email: runnerDoc.email, accessToken: token });
        })
    } catch (error) {
        res.status(500).json({ message: error.message || 'Error processing request' });
    }
}
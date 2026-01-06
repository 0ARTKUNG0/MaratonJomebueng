const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const runnerSchema = new Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, required: true },
    citizenId: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    is_disabled: { type: Boolean, required: true },
});

const RunnerModel = model("Runner", runnerSchema)
module.exports = RunnerModel;
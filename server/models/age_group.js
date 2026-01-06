const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const ageGroupSchema = new Schema({
    category_id: {
        type: Schema.Types.ObjectId,
        ref: 'RaceCategory',
        required: true
    },
    gender: {
        type: String,
        enum: ['M', 'F'],
        required: true
    },
    min_age: {
        type: Number,
        required: true
    },
    max_age: {
        type: Number,
        required: true
    },
    label: {
        type: String,
        required: true
    }
});

const AgeGroupModel = model("AgeGroup", ageGroupSchema);
module.exports = AgeGroupModel;

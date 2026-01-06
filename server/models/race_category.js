const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const raceCategorySchema = new Schema({
    name: {
        type: String,
        required: true
    },
    distance_km: {
        type: Number,
        required: true
    },
    start_time: {
        type: String,
        required: true
    },
    time_limit: {
        type: String,
        required: true
    },
    giveaway_type: {
        type: String,
        required: true
    }
});

const RaceCategoryModel = model("RaceCategory", raceCategorySchema);
module.exports = RaceCategoryModel;

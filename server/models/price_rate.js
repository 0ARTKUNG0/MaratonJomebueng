const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const priceRateSchema = new mongoose.Schema({
    category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RaceCategory',
        required: true,
    },
    runner_type: {
        type: String,
        required: true,
    },
    amout: {
        type: Number,
        required: true,
    },
},
    {
    collection: 'price_rate',
    timestamps: false,
});
//เพื่อไม้ให้มีการซ้ำกันของ category_id และ runner_type
priceRateSchema.index(
    { category_id: 1, runner_type: 1 }, 
    { unique: true }
);
module.exports = model("price_rate", priceRateSchema);
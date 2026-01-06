const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const shippingOptionSchema = new Schema({
    type: { 
        type: String, 
        enum: ['EMS', 'Pickup'], 
        required: true 
    },
    cost: { 
        type: Number, 
        required: true,
        default: 0
    },
    detail: { 
        type: String, 
        required: true 
    }
});

const ShippingOptionModel = model("ShippingOption", shippingOptionSchema);
module.exports = ShippingOptionModel;

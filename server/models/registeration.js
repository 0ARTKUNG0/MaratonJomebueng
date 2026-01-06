const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const registrationSchema = new Schema({
    runner_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'Runner', 
        required: true 
    },
    shipping_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'ShippingOption', 
        required: true 
    },
    category_id: {
        type: Schema.Types.ObjectId,
        required: true
    },
    price_id: {
        type: Schema.Types.ObjectId,
        required: true
    },
    reg_date: { 
        type: Date, 
        default: Date.now 
    },
    shirt_size: { 
        type: String, 
        required: true 
    },
    bib_number: { 
        type: String 
    },
    status: { 
        type: String, 
        enum: ['Pending', 'Paid', 'Cancelled'], 
        default: 'Pending' 
    }
});

const RegistrationModel = model("Registration", registrationSchema);
module.exports = RegistrationModel;

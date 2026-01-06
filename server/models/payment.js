const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const paymentSchema = new Schema({
    reg_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'Registration', 
        required: true 
    },
    total_amount: { 
        type: Number, 
        required: true 
    },
    payment_time: { 
        type: Date, 
        default: Date.now 
    },
    payment_method: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['Success', 'Failed', 'Pending'],
        default: 'Pending'
    }
});

const PaymentModel = model("Payment", paymentSchema);
module.exports = PaymentModel;

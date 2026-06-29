import mongoose from "mongoose";

const OrderHeaderSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    // Order Info
    orderDate: { type: Date, default: Date.now },
    orderTotal: { type: Number, required: true },
    orderStatus: { type: String, default: "Pending" }, 
    
    // Pickup Details
    name: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    streetAddress: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },

    // Payment Section (Future Ready)
    paymentStatus: { type: String, default: "Pending" }, 
    paymentDate: { type: Date },
    transactionId: { type: String }, 
    paymentDueDate: { type: Date }
});

export default mongoose.model("OrderHeader", OrderHeaderSchema);
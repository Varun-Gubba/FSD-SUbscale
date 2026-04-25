const mongoose = require("mongoose");

const InvoiceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: { type: String, enum: ["paid", "failed", "pending"], default: "pending" },
    plan: { type: String },
    billingPeriodStart: { type: Date },
    billingPeriodEnd: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Invoice", InvoiceSchema);
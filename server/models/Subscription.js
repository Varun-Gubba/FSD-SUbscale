const mongoose = require("mongoose");

const SubscriptionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: String, enum: ["free", "pro", "enterprise"], default: "free" },
    status: {
        type: String,
        enum: ["active", "past_due", "grace_period", "suspended", "cancelled"],
        default: "active",
    },
    stripeSubscriptionId: { type: String, unique: true, sparse: true },
    billingCycleStart: { type: Date, default: Date.now },
    gracePeriodEnd: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Subscription", SubscriptionSchema);
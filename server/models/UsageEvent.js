const mongoose = require("mongoose");

const UsageEventSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    eventType: { type: String, required: true }, // "api_call", "storage_gb"
    quantity: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model("UsageEvent", UsageEventSchema);